// module imports
import {
  handleArrowNav
} from './navigation.js';

// IIFE
(() => {
  // empty sound object
  const sounds = {};
  // array of sound objects with region, name, file, label, and key
  const soundArr = [
    { region: "barks", name: 'barkOne', file: 'bark-1.mp3', label: 'C', key: 'KeyC' },
    { region: "barks", name: 'barkTwo', file: 'bark-2.mp3', label: 'D', key: 'KeyD' },
    { region: "barks", name: 'barkThree', file: 'bark-3.mp3', label: 'E', key: 'KeyE' },
    { region: "lasers", name: 'laserOne', file: 'laser-1.mp3', label: 'F', key: 'KeyF' },
    { region: "lasers", name: 'laserTwo,', file: 'laser-2.mp3', label: 'G', key: 'KeyG' },
    { region: "lasers", name: 'laserThree', file: 'laser-3.mp3', label: 'A', key: 'KeyA' },
    { region: "toot", name: 'toot', file: 'fart.mp3', label: 'B', key: 'KeyB' }
  ]
  // keeping track of buttons
  const buttons = [];
  // loop over sounds & assign to region
  soundArr.forEach((sound) => {
    // create sound elements
    sounds[sound.name] = new Audio(`sounds/${sound.file}`);
    // grab parent element
    const buttonParent = document.querySelector(`#${sound.region}`);
    //create buttons
    const newButton = document.createElement('button');
    // pushing new buttons into buttons array
    buttons.push(newButton);
    // set text to button letter
    newButton.innerText = sound.label;
    // append button to parent
    buttonParent.appendChild(newButton);
    // set text of new button to sound.key
    newButton.addEventListener("click", (e) => { sounds[sound.name].cloneNode().play() });
  });
  // key event handler function for key presses
  const handleKeyEvent = (e) => {
    // all sounds
    soundArr.forEach((sound) => {
      // grabbing key and comparing it to code
      if (sound.key === e.code) {
        sounds[sound.name].cloneNode().play();
      }
    });
    // keeping track of region via closest region
    const currentRegion = e.target.closest('div[role="region"]');
    // calling handleArrowNav to move through buttons in region via arrow navigation
    handleArrowNav(e, buttons, currentRegion);
  }
  // listening for keydown events on window
  window.addEventListener('keydown', handleKeyEvent);

})();