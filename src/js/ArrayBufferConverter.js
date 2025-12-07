

export default class ArrayBufferConverter {
  constructor() {
    this.buffer;
  }

  // Загрузить буфер данных
  load(buffer) {
    this.buffer = buffer.slice(); 
  }

  // Преобразовать буфер в строку
  toString() {
    if (!this.buffer) {
      throw new Error("Буфер не загружен.");
    }

    const view = new Uint16Array(this.buffer); 
    let str = "";

    for (let i = 0; i < view.length; i++) {
      str += String.fromCharCode(view[i]); 
    }

    return str;
  }
}