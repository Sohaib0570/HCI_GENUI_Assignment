# MOMENT — Emotion-adaptive watch shop

HCI_GENUI_Assignment: a responsive watch-shop landing page with **three states only: happy, neutral, and sad**. Select a state to change the layout, colour palette, headline, and collection presentation.

## Run locally

Install Node.js 20 or newer, clone this repository, and run:

```sh
npm start
```

Open **http://localhost:5173**. There are no package dependencies to install. Run `npm test` for the automated checks.

## Three UI states

| State | Design | Collection |
| --- | --- | --- |
| Neutral | Balanced editorial split, natural green tones, structured layout | All three watches |
| Happy | Warm sunshine palette, rounded hero, tilted watch, staggered product cards | Colourful Sol watch first |
| Sad | Soft blue palette, generous space, upright watch, gentler wording | One watch initially; show-all control |

Share a specific state using `?mood=happy`, `?mood=neutral`, or `?mood=sad`.

These are design hypotheses for a classroom prototype, not claims that every person with a particular emotion prefers the same interface. Product prices remain identical across states. Products and the MOMENT brand are fictional. Product details work; purchasing is outside this landing-page demo.

## Optional camera experiment

1. Select **Try with camera**, read the explanation, and choose **Enable camera**.
2. Grant camera permission. Audio is never requested.
3. The browser downloads the pinned `@vladmandic/face-api@1.7.15` library and tiny-face/expression models from jsDelivr.
4. Video frames are processed locally. Exactly one visible face, an expression score of at least 0.65, and three consecutive matching estimates are required before a suggestion appears.
5. Choose **Use … experience** to apply the suggestion, or use manual selection.

**A facial-expression estimate is not a reliable measurement of a person's actual emotion.** Scores are model outputs, not calibrated probabilities. Unsupported expressions and uncertain results do not force a theme. No images, recordings, identity descriptors, or emotion results are stored or uploaded. The CDN receives ordinary download-request metadata, not video frames. Google Fonts is used for optional typography; system fonts are the fallback.

Closing the camera dialog, stopping, hiding the tab, or leaving the page stops all camera tracks. Camera access requires HTTPS or localhost and a supported browser. No camera, denied permissions, network/model-loading errors, and unsupported devices have manual-selection fallbacks. Real-camera accuracy depends on hardware, lighting, expressions, and model limitations; it needs evaluation with consenting participants.

## Structure

```text
index.html         Accessible page shell and dialogs
styles.css         Three themes and responsive layouts
src/app.js         Theme selection and product interactions
src/moods.js       Theme data, product data, expression filtering
src/watch.js       Original SVG watch illustrations
src/camera.js      Opt-in camera and local expression suggestions
server.mjs         Dependency-free local HTTP server
test/              Node built-in tests
```

The storefront works without AI services, API keys, paid subscriptions, or a build step. The optional camera model needs an internet connection on first load. Manual selection does not depend on that model.

## Static hosting

The site can be hosted directly on GitHub Pages: in repository **Settings → Pages**, deploy from the **main** branch and **/ (root)**. Relative asset paths support the repository subdirectory. No backend is needed on static hosting. HTTPS enables camera permission prompts.

## References

- [MDN: getUserMedia, secure contexts and permission](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)
- [Face API source and tutorial](https://github.com/vladmandic/face-api)
- [Barrett et al. (2019): Emotional Expressions Reconsidered](https://pmc.ncbi.nlm.nih.gov/articles/PMC6640856/)

The optional third-party library and models retain their upstream licences. Watch artwork is original SVG created for this project.
