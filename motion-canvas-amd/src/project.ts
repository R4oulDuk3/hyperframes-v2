import {makeProject} from '@motion-canvas/core';

import hook from './scenes/hook?scene';
import nvda from './scenes/nvda?scene';
import stamps from './scenes/stamps?scene';
import amd from './scenes/amd?scene';

export default makeProject({
  scenes: [hook, nvda, stamps, amd],
});
