# Lecture 35: JavaScript Event Listeners

## 1. What Is an Event?

An **event** is an action or occurrence detected by the browser.

Examples include:

- Clicking a button
- Pressing a key
- Submitting a form
- Moving the mouse
- Loading a web page
- Scrolling a page
- Resizing the browser
- Dragging an element
- Touching or tapping a screen

## 2. What Is an Event Listener?

An **event listener** is a function that waits for a specific event and then executes code.

```javascript
element.addEventListener("eventName", function);
```

Example:

```javascript
const button = document.querySelector("#turnOn");

button.addEventListener("click", () => {
    console.log("Button clicked");
});
```

The listener has three main parts:

1. `element` - the HTML element being observed
2. `"eventName"` - the event to listen for
3. Callback function - the code that runs when the event occurs

## 3. Add, Remove, and Replace Listeners

```javascript
function handleClick() {
    console.log("Clicked");
}

button.addEventListener("click", handleClick);

// Remove the listener
button.removeEventListener("click", handleClick);
```

The listener must use the exact same callback function to be removed.

The inline property method can also be used, but it normally allows only one handler for an event:

```javascript
button.onclick = () => {
    console.log("Clicked");
};

// Remove it
button.onclick = null;
```

`addEventListener()` is generally preferred because multiple handlers can be added.

```javascript
button.addEventListener("click", firstHandler);
button.addEventListener("click", secondHandler);
```

## 4. The Event Object

The callback receives an event object containing information about the event.

```javascript
button.addEventListener("click", (event) => {
    console.log(event);
    console.log(event.target);
    console.log(event.type);
});
```

Important event properties:

| Property | Use |
|---|---|
| `event.target` | The element that triggered the event |
| `event.currentTarget` | The element whose listener is currently running |
| `event.type` | The event name, such as `"click"` |
| `event.preventDefault()` | Prevents the browser's default behavior |
| `event.stopPropagation()` | Stops the event from continuing to ancestor elements |

## 5. Mouse Events

| Event Listener | When It Runs |
|---|---|
| `click` | The element is pressed and released |
| `dblclick` | The element is clicked twice |
| `mousedown` | A mouse button is pressed |
| `mouseup` | A mouse button is released |
| `mousemove` | The mouse moves over the element |
| `mouseover` | The pointer enters the element or one of its children |
| `mouseout` | The pointer leaves the element or one of its children |
| `mouseenter` | The pointer enters the element; no bubbling |
| `mouseleave` | The pointer leaves the element; no bubbling |
| `contextmenu` | The context menu is requested, usually by right-click |
| `auxclick` | A non-primary mouse button is clicked |
| `wheel` | The mouse wheel or touchpad scroll is used |

Example:

```javascript
button.addEventListener("click", () => {
    console.log("Clicked");
});

button.addEventListener("mouseover", () => {
    button.style.cursor = "pointer";
});

button.addEventListener("mouseout", () => {
    console.log("Mouse left the button");
});

document.addEventListener("mousemove", (event) => {
    console.log(event.clientX, event.clientY);
});

document.addEventListener("wheel", (event) => {
    console.log("Scroll amount:", event.deltaY);
});
```

### Mouse Position Properties

- `clientX` / `clientY`: position relative to the browser viewport
- `pageX` / `pageY`: position relative to the document
- `screenX` / `screenY`: position relative to the physical screen

## 6. Keyboard Events

| Event Listener | When It Runs |
|---|---|
| `keydown` | A key is pressed |
| `keyup` | A key is released |
| `keypress` | A printable character is being produced; deprecated |

```javascript
document.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        console.log("Enter was pressed");
    }

    if (event.ctrlKey && event.key === "s") {
        event.preventDefault();
        console.log("Save shortcut detected");
    }
});
```

Useful keyboard properties:

- `event.key`: `"Enter"`, `"Escape"`, `"a"`, and so on
- `event.code`: `"KeyA"`, `"Enter"`, `"ArrowUp"`, and so on
- `event.shiftKey`
- `event.ctrlKey`
- `event.altKey`
- `event.metaKey`
- `event.repeat`

Use `keydown` for shortcuts and `keyup` when an action should happen after a key is released.

## 7. Form Events

| Event Listener | When It Runs |
|---|---|
| `submit` | A form is submitted |
| `reset` | A form is reset |
| `input` | A form control's value changes |
| `change` | A control's value is committed |
| `focus` | An element receives focus |
| `blur` | An element loses focus |
| `focusin` | An element or descendant receives focus; bubbles |
| `focusout` | An element or descendant loses focus; bubbles |
| `invalid` | Form validation fails |

```javascript
const form = document.querySelector("#registrationForm");
const nameInput = document.querySelector("#name");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    console.log("Form submitted");
});

nameInput.addEventListener("input", () => {
    console.log(nameInput.value);
});

nameInput.addEventListener("change", () => {
    console.log("Final value:", nameInput.value);
});

nameInput.addEventListener("focus", () => {
    console.log("Input focused");
});

nameInput.addEventListener("blur", () => {
    console.log("Input lost focus");
});
```

Use `input` for live validation or live search. Use `change` for actions that should happen after a value is finalized.

## 8. HTML Document and Window Events

| Event Listener | When It Runs |
|---|---|
| `DOMContentLoaded` | HTML has loaded and the DOM is ready |
| `load` | The window or a resource finishes loading |
| `beforeunload` | The page is about to unload |
| `unload` | The page is unloading |
| `resize` | The browser window or element resizes |
| `scroll` | A scrollable element is scrolled |
| `hashchange` | The URL hash changes |
| `popstate` | Browser history is moved back or forward |
| `visibilitychange` | Page visibility changes |

```javascript
document.addEventListener("DOMContentLoaded", () => {
    console.log("DOM is ready");
});

window.addEventListener("load", () => {
    console.log("Page and resources loaded");
});

window.addEventListener("resize", () => {
    console.log(window.innerWidth, window.innerHeight);
});

window.addEventListener("scroll", () => {
    console.log(window.scrollY);
});

document.addEventListener("visibilitychange", () => {
    console.log(document.visibilityState);
});
```

## 9. Touch and Pointer Events

Pointer events work with a mouse, pen, touch, or other pointing device.

| Event Listener | When It Runs |
|---|---|
| `pointerdown` | A pointer contacts the surface |
| `pointerup` | A pointer leaves the surface |
| `pointermove` | A pointer moves |
| `pointerenter` | A pointer enters an element |
| `pointerleave` | A pointer leaves an element |
| `pointerover` | A pointer moves onto an element |
| `pointerout` | A pointer moves out of an element |
| `pointercancel` | A pointer operation is canceled |
| `gotpointercapture` | The element receives pointer capture |
| `lostpointercapture` | Pointer capture is released |

Touch events are the older touch-specific alternative:

| Event Listener | When It Runs |
|---|---|
| `touchstart` | A touch begins |
| `touchmove` | A touch point moves |
| `touchend` | A touch ends |
| `touchcancel` | A touch is interrupted |

```javascript
const surface = document.querySelector("#surface");

surface.addEventListener("pointerdown", (event) => {
    console.log("Pointer type:", event.pointerType);
});

surface.addEventListener("pointermove", (event) => {
    console.log(event.clientX, event.clientY);
});
```

Pointer events are generally recommended over separate mouse and touch listeners.

## 10. Drag and Drop Events

| Event Listener | When It Runs |
|---|---|
| `dragstart` | Dragging begins |
| `drag` | The element is being dragged |
| `dragenter` | A dragged item enters a drop area |
| `dragover` | A dragged item moves over a drop area |
| `dragleave` | A dragged item leaves a drop area |
| `drop` | A dragged item is dropped |
| `dragend` | The drag operation ends |

```javascript
dropZone.addEventListener("dragover", (event) => {
    event.preventDefault();
});

dropZone.addEventListener("drop", (event) => {
    event.preventDefault();
    console.log(event.dataTransfer.files);
});
```

`dragover` must call `preventDefault()` for a custom drop zone to accept a drop.

## 11. Clipboard and Selection Events

| Event Listener | When It Runs |
|---|---|
| `copy` | Copy action occurs |
| `cut` | Cut action occurs |
| `paste` | Paste action occurs |
| `select` | Text is selected in a text control |
| `selectionchange` | The text selection changes |

```javascript
input.addEventListener("paste", (event) => {
    const pastedText = event.clipboardData.getData("text");
    console.log(pastedText);
});

document.addEventListener("selectionchange", () => {
    console.log(window.getSelection().toString());
});
```

## 12. Media Events

Common events for `<audio>`, `<video>`, and related media elements:

| Event Listener | When It Runs |
|---|---|
| `play` | Playback starts |
| `playing` | Playback is active |
| `pause` | Playback pauses |
| `ended` | Playback reaches the end |
| `timeupdate` | The current playback time changes |
| `volumechange` | Volume or mute state changes |
| `loadeddata` | Current media frame is available |
| `loadedmetadata` | Duration and dimensions are available |
| `canplay` | Media can start playing |
| `waiting` | Playback is waiting for data |
| `progress` | The browser is downloading media |
| `seeking` | A seek operation begins |
| `seeked` | A seek operation ends |
| `durationchange` | Duration changes |
| `ratechange` | Playback speed changes |

```javascript
video.addEventListener("play", () => {
    console.log("Video started");
});

video.addEventListener("timeupdate", () => {
    console.log(video.currentTime);
});

video.addEventListener("ended", () => {
    console.log("Video finished");
});
```

## 13. File and Image Events

| Event Listener | When It Runs |
|---|---|
| `change` | A file input or another control value changes |
| `load` | A resource or image finishes loading |
| `error` | A resource fails to load |
| `progress` | Upload or download progress occurs |
| `abort` | Loading or uploading is canceled |

```javascript
const fileInput = document.querySelector("#fileInput");

fileInput.addEventListener("change", () => {
    const files = fileInput.files;
    console.log(files);
});

const image = document.querySelector("#myImg");

image.addEventListener("load", () => {
    console.log("Image loaded");
});

image.addEventListener("error", () => {
    console.log("Image could not be loaded");
});
```

## 14. Animation and Transition Events

| Event Listener | When It Runs |
|---|---|
| `animationstart` | A CSS animation starts |
| `animationiteration` | A CSS animation repeats |
| `animationend` | A CSS animation finishes |
| `animationcancel` | A CSS animation is canceled |
| `transitionrun` | A CSS transition starts running |
| `transitionstart` | A CSS transition begins |
| `transitionend` | A CSS transition finishes |
| `transitioncancel` | A CSS transition is canceled |

```javascript
element.addEventListener("transitionend", (event) => {
    console.log("Transition property:", event.propertyName);
});

element.addEventListener("animationend", () => {
    console.log("Animation complete");
});
```

## 15. Other Important Browser Events

| Event Listener | When It Runs |
|---|---|
| `storage` | A different document changes local or session storage |
| `online` | The browser gains an internet connection |
| `offline` | The browser loses an internet connection |
| `message` | A message arrives from another window, worker, or iframe |
| `error` | A JavaScript or resource error occurs |
| `beforeprint` | Printing is about to begin |
| `afterprint` | Printing is complete or canceled |
| `pageshow` | The page is displayed |
| `pagehide` | The page is being hidden |
| `fullscreenchange` | Fullscreen mode changes |
| `readystatechange` | The document loading state changes |

```javascript
window.addEventListener("online", () => {
    console.log("Internet connection restored");
});

window.addEventListener("offline", () => {
    console.log("Internet connection lost");
});

window.addEventListener("storage", (event) => {
    console.log(event.key, event.newValue);
});
```

## 16. Event Bubbling

When an event occurs on an element, it can travel upward through its parent elements:

```text
button -> div -> body -> html -> document
```

Example:

```html
<div id="parent">
    <button id="child">Click</button>
</div>
```

```javascript
parent.addEventListener("click", () => {
    console.log("Parent received the event");
});

child.addEventListener("click", () => {
    console.log("Child received the event");
});
```

Clicking the child may log the child handler first and then the parent handler.

## 17. Stop Propagation

`stopPropagation()` prevents an event from reaching ancestor listeners.

```javascript
child.addEventListener("click", (event) => {
    event.stopPropagation();
    console.log("Only child handler runs");
});
```

Use it only when ancestor handlers should not respond.

## 18. Event Capturing

Events can be handled in the capture phase, before they reach the target.

```javascript
parent.addEventListener(
    "click",
    () => {
        console.log("Parent capture handler");
    },
    true
);

child.addEventListener("click", () => {
    console.log("Child handler");
});
```

The event flow is:

1. Capture
2. Target
3. Bubble

The third argument is normally `false` or omitted. Set it to `true` only when capture behavior is required.

## 19. Event Delegation

Event delegation places one listener on a parent element and uses `event.target` to detect which child caused the event.

```html
<ul id="taskList">
    <li>Study</li>
    <li>Practice</li>
    <li>Exercise</li>
</ul>
```

```javascript
const taskList = document.querySelector("#taskList");

taskList.addEventListener("click", (event) => {
    if (event.target.matches("li")) {
        console.log("Selected:", event.target.textContent);
    }
});
```

Benefits:

- Handles many elements with one listener
- Works for dynamically added elements
- Uses less memory than adding a listener to every item

## 20. Listener Options

`addEventListener()` accepts an options object:

```javascript
element.addEventListener("click", handleClick, {
    capture: false,
    once: true,
    passive: true
});
```

| Option | Meaning |
|---|---|
| `capture` | Listen during the capture phase |
| `once` | Automatically remove the listener after the first event |
| `passive` | Tell the browser the listener will not call `preventDefault()`; useful for scrolling and touch |

To remove a listener using options, matching capture is important:

```javascript
element.removeEventListener("click", handleClick, true);
```

`once: true` is useful for a one-time welcome action or one-time button action.

## 21. Preventing Default Browser Behavior

Some events have built-in browser behavior.

Examples:

- Form submission reloads or navigates
- Clicking a link opens or navigates to a URL
- Right-click opens a context menu
- Dragging text or images starts a drag operation

```javascript
link.addEventListener("click", (event) => {
    event.preventDefault();
    console.log("Link navigation stopped");
});

form.addEventListener("submit", (event) => {
    event.preventDefault();
});
```

Do not use `preventDefault()` unless the default behavior is intentionally changed.

## 22. Image Toggle Example

The class example uses `click`, `mouseover`, and `mouseout` listeners.

```javascript
const turnOn = document.querySelector("#turnOn");
const turnOff = document.querySelector("#turnOff");
const bulbImage = document.querySelector("#myImg");
const toggleButton = document.querySelector("#toggleBtn");

turnOn.addEventListener("click", () => {
    bulbImage.src = "pic_bulbon.gif";
});

turnOff.addEventListener("click", () => {
    bulbImage.setAttribute("src", "pic_bulboff.gif");
});

turnOn.addEventListener("mouseover", () => {
    turnOn.style.cursor = "pointer";
});

turnOff.addEventListener("mouseout", () => {
    turnOff.style.cursor = "pointer";
});

toggleButton.addEventListener("click", () => {
    const isOn = bulbImage.src.includes("pic_bulbon.gif");
    bulbImage.src = isOn
        ? "pic_bulboff.gif"
        : "pic_bulbon.gif";
});
```

The toggle button checks the current image file name and changes to the opposite state.

## 23. When to Use Which Event

| Task | Recommended Listener |
|---|---|
| Button or element click | `click` |
| Pointer movement | `pointermove` or `mousemove` |
| Keyboard shortcut | `keydown` |
| Key release | `keyup` |
| Live text input | `input` |
| Final select/dropdown value | `change` |
| Form submission | `submit` |
| Page ready | `DOMContentLoaded` |
| Page or resource fully loaded | `load` |
| Browser resize | `resize` |
| Page scrolling | `scroll` |
| Touch and mouse in one system | `pointerdown`, `pointermove`, `pointerup` |
| Many generated list items | One `click` listener using delegation |

## 24. Important Notes

- Put JavaScript after the HTML or use `DOMContentLoaded`.
- Select elements correctly before attaching listeners.
- Use `const` or `let` for stored elements.
- Function names are used without parentheses when removing them.
- Arrow functions are convenient but need a named function if removal is required.
- `event.target` is the element that started the event.
- `event.currentTarget` is the element running the listener.
- Event listeners make web pages interactive.
- Every listener can receive a callback that reads and changes HTML, CSS, or JavaScript state.

## 25. Conclusion

JavaScript event listeners allow a webpage to detect user actions and browser changes, then run the appropriate code in response. They are essential for creating interactive, responsive, and user-friendly applications. By understanding event types, the event object, bubbling and capturing, event delegation, and default behavior, developers can build applications that respond efficiently and correctly. The key is to choose the proper listener, attach it to the correct element, use a clear callback function, and remove listeners when they are no longer needed.
