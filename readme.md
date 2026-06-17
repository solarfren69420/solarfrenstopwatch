# SolarFren's Stopwatch

![SolarFren's Stopwatch](screenshot.png)

A floating Tampermonkey stopwatch overlay that works on almost any webpage.

Includes:

- Digital stopwatch display
- Analog stopwatch display
- Draggable floating popup
- Embedded Base64 SolarFren graphic
- Color palette switcher
- Start / pause / reset controls
- Hide button
- Tampermonkey menu commands
- Persistent elapsed time and position using `localStorage`

---

## Installation

1. Install the Tampermonkey browser extension.
2. Open Tampermonkey.
3. Click **Create a new script**.
4. Delete the default template.
5. Paste in the full `SolarFren's Stopwatch` userscript code.
6. Press **File → Save** or use `Ctrl + S`.
7. Open any webpage.

The stopwatch should appear as a floating overlay.

---

## Controls

### Main Buttons

| Button | Action |
|---|---|
| Start | Starts the stopwatch |
| Pause | Pauses the stopwatch |
| Reset | Resets the stopwatch to zero |
| Hide | Hides the overlay |

### Header Buttons

| Button | Action |
|---|---|
| − | Minimizes / expands the stopwatch body |
| × | Hides the overlay |

---

## Dragging

Click and drag anywhere on the stopwatch background to move it around the page.

The position is saved automatically.

---

## Color Palettes

The stopwatch includes multiple built-in palettes:

- Gold
- Slime
- Blue
- Void
- Alarm
- Solar
- Mono

Click a palette circle to instantly change the theme.

Your selected palette is saved automatically.

---

## Keyboard Shortcut

Press:

```text
Alt + S
