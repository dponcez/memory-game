import { getHTMLRefs } from 'variables/globals.js';
import { states } from 'variables/constants.js';
import { buildCurrentLevel } from './buildCurrentLevel.js';

export async function loadMasterIcons(){
  const { grid } = getHTMLRefs();
  
  if(!grid){
    throw new Error('The element with the "data-grid" attribute was not found')
  }

  const response = await fetch(states.url);
  if(!response.ok){
    throw new Error(`Error loading JSON file: ${response.status}`)
  }

  const data = await response.json();
  if(!Array.isArray(data.MASTER_ICONS)){
    throw new Error("The JSON doesn't contain a valid MASTER_ICONS array")
  }

  states.masterIcons = data.MASTER_ICONS;
  buildCurrentLevel();
}