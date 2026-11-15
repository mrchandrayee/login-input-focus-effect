# Login Input Focus Effect

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/login-input-focus-effect/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the **Login Input Focus Effect** shown in the uploaded screen recording.

## Included
- Dark charcoal page and centered neumorphic login panel.
- Login heading.
- Username and Password fields.
- Floating labels: labels move above the input on focus or when a value is entered.
- Cyan focus border and soft glow.
- Cyan Login button with hover lift/glow and active press scale.
- Responsive layout and reduced-motion support.

## CSS values visible in the recording
The readable source snippets include:
- `.input-group label`: `position: absolute`, `left: 15px`, `top: 15px`, `color: #777`, `pointer-events: none`, `transition: 0.3s ease`.
- Focus / filled label: `top: -10px`, `left: 12px`, `padding: 0 7px`, `background: #161b22`, `color: #00d9ff`, `font-size: 13px`.
- Button hover: `transform: translateY(-3px)` and `box-shadow: 0 0 20px rgba(0, 217, 255, 0.7)`.
- Button active: `transform: scale(0.97)`.
- Input transition: `0.4s ease`.

## Run
Open `index.html` in a browser, or open the folder in VS Code and run it with Live Server. No npm install or build step is needed.

## Note on source extraction
The video is a screen recording and the editor text is only partly legible. The CSS declarations listed above are transcribed from readable frames. The rest of the files complete the visible design and behavior as a runnable implementation; they are not represented as a byte-for-byte copy of the unseen original source.

The form is a UI demo only. It does not authenticate users or send/store passwords.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
