function copyBusyEventsGmailToDecisionVault() {
    var primaryCalendarId = "ccardeno@decisionvault.com";
    var gmailCalendarId = "ccardenoc@gmail.com";
    var primaryCalendar = CalendarApp.getCalendarById(primaryCalendarId);
    var gmailCalendar = CalendarApp.getCalendarById(gmailCalendarId);
    
    var now = new Date();
    var future = new Date();
    future.setDate(future.getDate() + 7); // Sync 7 days ahead
    
    var events = gmailCalendar.getEvents(now, future);
    
    // First, get all existing "-" events in the primary calendar for potential cleanup
    var existingDashEvents = primaryCalendar.getEvents(now, future).filter(function(event) {
      return event.getTitle() === "-" && !event.isAllDayEvent();
    });
    
    // Create a map of Gmail events (excluding DV events) by time slot for quick lookup
    var gmailEventsByTimeSlot = {};
    for (var i = 0; i < events.length; i++) {
      var event = events[i];
      if (event.isAllDayEvent() || event.getTitle().startsWith("DV ")) continue;
      
      var timeKey = event.getStartTime().getTime() + "-" + event.getEndTime().getTime();
      if (!gmailEventsByTimeSlot[timeKey]) {
        gmailEventsByTimeSlot[timeKey] = [];
      }
      gmailEventsByTimeSlot[timeKey].push(event);
    }
    
    // Check existing "-" events and remove those that no longer have corresponding Gmail events
    for (var i = 0; i < existingDashEvents.length; i++) {
      var dashEvent = existingDashEvents[i];
      var timeKey = dashEvent.getStartTime().getTime() + "-" + dashEvent.getEndTime().getTime();
      
      if (!gmailEventsByTimeSlot[timeKey]) {
        // No Gmail events at this time slot, remove the "-" event
        try {
          dashEvent.deleteEvent();
          Logger.log("Deleted orphaned dash event at " + dashEvent.getStartTime());
        } catch (error) {
          Logger.log("Error deleting orphaned dash event: " + error.toString());
        }
      }
    }
    
    // Now process Gmail events as before
    for (var i = 0; i < events.length; i++) {
      var event = events[i];
      if (event.isAllDayEvent()) continue;
      
      // Handle DV events - check for outdated events and clean up
      if (event.getTitle().startsWith("DV ")) {
        var originalTitle = event.getTitle().substring(3); // Remove "DV " prefix
        var existingEvents = primaryCalendar.getEvents(event.getStartTime(), event.getEndTime());
        var foundMatchingEvent = false;
        
        // Check if there's a matching event in DV calendar
        for (var j = 0; j < existingEvents.length; j++) {
          if (existingEvents[j].getTitle() === originalTitle &&
              existingEvents[j].getStartTime().getTime() === event.getStartTime().getTime() &&
              existingEvents[j].getEndTime().getTime() === event.getEndTime().getTime()) {
            foundMatchingEvent = true;
            break;
          }
        }
        
        if (!foundMatchingEvent) {
          // Event was deleted/moved from DV calendar, so delete the outdated Gmail copy
          try {
            event.deleteEvent();
            Logger.log("Deleted outdated Gmail event: " + event.getTitle() + " at " + event.getStartTime());
          } catch (error) {
            Logger.log("Error deleting outdated event: " + error.toString());
          }
        }
      } else {
        // Copy everything EXCEPT DV events (copy VA events, Lunch, Gym, everything else)
        var existingEvents = primaryCalendar.getEvents(event.getStartTime(), event.getEndTime());
        var hasNonDashEvent = false;
        var hasDashEvent = false;
        
        // Check what's already at this time
        for (var j = 0; j < existingEvents.length; j++) {
          if (existingEvents[j].getTitle() === "-") {
            hasDashEvent = true;
          } else {
            hasNonDashEvent = true;
          }
        }
        
        if (!hasNonDashEvent && !hasDashEvent) {
          // No events at all - create blocking event
          primaryCalendar.createEvent("-", event.getStartTime(), event.getEndTime(), {visibility: "private"});
          Logger.log("Created blocking event for: " + event.getTitle() + " at " + event.getStartTime());
        } else if (!hasNonDashEvent && hasDashEvent) {
          // Only dash events exist - no need to create another one
          Logger.log("Dash event already exists for: " + event.getTitle() + " at " + event.getStartTime());
        } else if (hasNonDashEvent) {
          // Scheduling conflict exists but no notification needed
          Logger.log("Scheduling conflict detected for: " + event.getTitle() + " at " + event.getStartTime());
        }
      }
    }
    
  }
  
