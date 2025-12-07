import Magician from "./js/Magician.js";
import ArrayBufferConverter from "./js/ArrayBufferConverter.js";


const magician = new Magician("Саруон", 100);


console.log(magician.attack); 
console.log(magician.calculateAttack(5)); 
magician.stoned = true;
console.log(magician.calculateAttack(5)); 


////////////////////////////////////

function getBuffer() {
  const data = "{\"data\":{\"user\":{\"id\":1,\"name\":\"Hitman\",\"level\":10\"}}";
  return (input => {
    const buffer = new ArrayBuffer(data.length * 2);
    const bufferView = new Uint16Array(buffer);
    for (let i = 0; i < input.length; i++) {
      bufferView[i] = input.charCodeAt(i);
    }
    return buffer;
  })(data);
}


const abc = new ArrayBufferConverter;
abc.load(getBuffer());
console.log(abc.toString()); 



