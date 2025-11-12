# A Light in Chorus Inspired Portfolio

A beautiful portfolio website featuring a **particle flower** made entirely of glowing neon particles, inspired by the indie game "A Light in Chorus" by Broken Fence Games.

## About the Aesthetic

This portfolio captures the mesmerizing "neon pointillism" visual style of the unreleased game "A Light in Chorus" - featuring:

- **Particle Flower**: An entire flower built from 500+ individual glowing particles
  - 8 alternating pink and purple petals made of particle clouds
  - Bright golden/white center with intense glow
  - Green particle stem with gentle swaying motion
  - Cyan particle leaves with natural curves
- **Neon color palette**: White, cyan, green, pink, purple, and gold particles
- **Dynamic effects**: Each particle gently orbits its position with pulsing glow
- **Interactive**: Mouse movement pushes particles away (they snap back into place)
- **Constellation connections**: Nearby particles within the same structure connect with subtle lines
- **Click effects**: Clicking creates a burst of sparkle particles in rainbow colors

## Features

- Fully responsive particle flower that repositions on screen resize
- Smooth particle animations (500+ particles)
- Interactive mouse effects - touch the flower and watch it react!
- Glass-morphism content cards
- Glowing text effects
- Gentle stem swaying animation

## Usage

Simply open `index.html` in a web browser. No build process or dependencies required!

### Customizing the Flower

**Edit your content** in `index.html`:
- Change "Your Name" to your actual name
- Update project descriptions
- Add your contact information

**Adjust flower structure** in `particles.js`:
- `petalCount`: Number of petals (line 115) - currently 8
- `petalLength`: How far petals extend (line 116) - currently 120px
- `particlesPerPetal`: Density of petals (line 118) - currently 50
- `stemHeight`: Length of stem (line 156) - currently 200px
- Flower colors can be changed by modifying petal/center colors (lines 123, 151)

**Adjust interaction** in `particles.js`:
- `mouse.radius`: Mouse interaction range (line 202)
- Particle orbit speeds and sizes throughout the FlowerParticle class

**Modify styles** in `styles.css`:
- Change color schemes
- Adjust glow effects
- Modify card layouts

## Color Palette

The neon colors are inspired by the game's aesthetic:
- White: `rgb(255, 255, 255)`
- Cyan: `rgb(100, 200, 255)`
- Green: `rgb(100, 255, 200)`
- Pink: `rgb(255, 100, 200)`
- Purple: `rgb(200, 100, 255)`
- Gold: `rgb(255, 200, 100)`

## Browser Support

Works in all modern browsers that support:
- HTML5 Canvas
- CSS3 animations
- ES6 JavaScript

## Performance

Optimized for smooth 60fps animation with:
- Efficient particle rendering
- Fade trails instead of full canvas clears
- Optimized distance calculations
- Responsive particle counts

## Credits

Visual style inspired by **"A Light in Chorus"** by Broken Fence Games - an unreleased indie game featuring groundbreaking particle-based aesthetics.

## License

Free to use and modify for personal and commercial projects.
