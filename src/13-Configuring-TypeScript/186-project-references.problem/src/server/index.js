"use strict";
// @ts-expect-error Should not access document
void document;
console.log(ONLY_AVAILABLE_IN_SERVER);
