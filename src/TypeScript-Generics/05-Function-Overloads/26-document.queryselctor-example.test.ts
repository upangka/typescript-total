import { Equal, Expect } from "@total-typescript/helpers"

/**
lib.dom.d.ts interface下的方法重载
  
 interface xxx{
    // 1️⃣
    querySelector<K extends keyof HTMLElementTagNameMap>(selectors: K): HTMLElementTagNameMap[K] | null;
    // 2️⃣
    querySelector<K extends keyof SVGElementTagNameMap>(selectors: K): SVGElementTagNameMap[K] | null;
    // 3️⃣
    querySelector<E extends Element = Element>(selectors: string): E | null;
 }
 */

const divElement = document.querySelector("div") // 匹配 1️⃣
const anchorElement = document.querySelector("a") // 匹配 1️⃣

const divElement2 = document.querySelector<HTMLDivElement>("div.foo") // 匹配 3️⃣

type tests = [
  Expect<Equal<typeof divElement, HTMLDivElement | null>>,
  Expect<Equal<typeof anchorElement, HTMLAnchorElement | null>>,
  Expect<Equal<typeof divElement2, HTMLDivElement | null>>,
]
