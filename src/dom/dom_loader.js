import { template } from 'modules/template.js';
import { setupEvents } from 'handlers/setupEvents.js';
import { loadMasterIcons } from 'modules/loadMasterIcons.js';
import { getHTMLRefs } from 'variables/globals.js';

export function domLoader(){
  template();
  setupEvents();

  loadMasterIcons().catch((error) => {
    console.error(`The icons couldn't displayed: ${error}`);

    const { grid } = getHTMLRefs();
    if(grid){
      grid.textContent = "The icons couldn't be loaded";
    }
  })
}