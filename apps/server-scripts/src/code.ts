function onOpen(e: GoogleAppsScript.Events.SheetsOnOpen) {
  const ui = SpreadsheetApp.getUi();
  ui.createAddonMenu().addItem('Sync Ads', 'showSidebar').addToUi();
  showSidebar();
}

function showSidebar() {
  const doc = HtmlService.createHtmlOutputFromFile('client/index');
  doc.setTitle('Lazy Ads Sync');
  SpreadsheetApp.getUi().showSidebar(doc);
}

function onInstall(e: GoogleAppsScript.Events.AddonOnInstall) {
  showSidebar();
}
