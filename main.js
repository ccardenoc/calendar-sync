function syncWorkCalendarsToGmail() {
    var gmailCalendarId = "ccardenoc@gmail.com";
    var decisionVaultCalendarId = "ccardeno@decisionvault.com";
    var vaultAppsCalendarId = "charly@vaultapps.com";
    
    var gmailCalendar = CalendarApp.getCalendarById(gmailCalendarId);
    var decisionVaultCalendar = CalendarApp.getCalendarById(decisionVaultCalendarId);
    var vaultAppsCalendar = CalendarApp.getCalendarById(vaultAppsCalendarId);
    
    var now = new Date();
    var future = new Date();
    future.setDate(future.getDate() + 7); // Sync 60 days ahead
    
    // Process DecisionVault events
    var decisionVaultEvents = decisionVaultCalendar.getEvents(now, future);
    for (var i = 0; i < decisionVaultEvents.length; i++) {
      var event = decisionVaultEvents[i];
      if (event.isAllDayEvent()) continue;
      if (event.getTitle() === "-") continue; // Ignore events with name "-"
      
      var prefixedTitle = "DV " + event.getTitle();
      var existingEvents = gmailCalendar.getEvents(event.getStartTime(), event.getEndTime());
      var alreadyExists = false;
      
      // Check if this exact event already exists (same title, start time, and end time)
      for (var j = 0; j < existingEvents.length; j++) {
        if (existingEvents[j].getTitle() === prefixedTitle &&
            existingEvents[j].getStartTime().getTime() === event.getStartTime().getTime() &&
            existingEvents[j].getEndTime().getTime() === event.getEndTime().getTime()) {
          alreadyExists = true;
          break;
        }
      }
      
      if (!alreadyExists) {
        gmailCalendar.createEvent(prefixedTitle, event.getStartTime(), event.getEndTime(), {
          visibility: "private",
          description: "Synced from DecisionVault calendar"
        });
      }
    }
    
    // Process VaultApps events
    var vaultAppsEvents = vaultAppsCalendar.getEvents(now, future);
    for (var i = 0; i < vaultAppsEvents.length; i++) {
      var event = vaultAppsEvents[i];
      if (event.isAllDayEvent()) continue;
      if (event.getTitle() === "-") continue; // Ignore events with name "-"
      
      var prefixedTitle = "VA " + event.getTitle();
      var existingEvents = gmailCalendar.getEvents(event.getStartTime(), event.getEndTime());
      var alreadyExists = false;
      
      // Check if this exact event already exists (same title, start time, and end time)
      for (var j = 0; j < existingEvents.length; j++) {
        if (existingEvents[j].getTitle() === prefixedTitle &&
            existingEvents[j].getStartTime().getTime() === event.getStartTime().getTime() &&
            existingEvents[j].getEndTime().getTime() === event.getEndTime().getTime()) {
          alreadyExists = true;
          break;
        }
      }
      
      if (!alreadyExists) {
        gmailCalendar.createEvent(prefixedTitle, event.getStartTime(), event.getEndTime(), {
          visibility: "private",
          description: "Synced from VaultApps calendar"
        });
      }
    }
  }