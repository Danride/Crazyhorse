'use strict';
function shout(c){if(c.shouted||!speechAllowed(3)||!say(c,true))return;c.shouted=true;speakNpcLine(c,true);}
