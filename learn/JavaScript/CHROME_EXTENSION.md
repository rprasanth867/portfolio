### Chrome Extension
- Enhance the browser experience
- customize the user interface
- observing browser events
- modifying web
- can be built using HTML, CSS, JavaScript
- Access to Chrome Extension APIs along with Web APIs
- chrome://extensions    --    manage extensions

**Terminology:**
- Manifest
- Service workers
- Content scripts
- Toolbar actions
- Side panel
- DeclarativeNetRequest

```json
{
  "manifest_version": 3,
  "name": "Focus Mode",
  "description": "Enable focus mode on Chrome's official Extensions and Chrome Web Store documentation.",
  "version": "1.0",
  "icons": {
    "16": "images/icon-16.png",
    "32": "images/icon-32.png",
    "48": "images/icon-48.png",
    "128": "images/icon-128.png"
  },
  "content_scripts": [
    {
      "js": ["scripts/content.js"],
      "matches": [
        "https://developer.chrome.com/docs/extensions/*",
        "https://developer.chrome.com/docs/webstore/*"
      ]
    }
  ],
  "background": {
    "service_worker": "background.js"
  },
  "permissions": ["activeTab", "scripting", "storage", "alarms"],
  "commands": {
    "_execute_action": {
      "suggested_key": {
        "default": "Ctrl+B",
        "mac": "Command+B"
      }
    }
  },
  "action": {
    "default_popup": "popup.html"
  }
}
```
