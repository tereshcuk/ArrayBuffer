
import ArrayBufferConverter from "../ArrayBufferConverter.js";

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

describe("ArrayBufferConverter", () => {
  test("Загрузка и чтение буфера", () => {
    const converter = new ArrayBufferConverter();
    const buffer = getBuffer();
    converter.load(buffer);

    const result = converter.toString();
    expect(result).toMatchSnapshot(); // {"data":{"user":{"id":1,"name":"Hitman","level":10}}}
  });

  test("Ошибка при чтении незагруженного буфера", () => {
    const converter = new ArrayBufferConverter();
    expect(() => converter.toString()).toThrow("Буфер не загружен.");
  });

  test("Переопределение буфера", () => {
    const converter = new ArrayBufferConverter();
    const firstBuf = getBuffer();
    const secondBuf = getBuffer();

    converter.load(firstBuf);
    expect(converter.toString()).toMatchSnapshot(); // Первое значение

    converter.load(secondBuf);
    expect(converter.toString()).toMatchSnapshot(); // Второе значение
  });
});