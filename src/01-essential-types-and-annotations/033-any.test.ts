import { expect, it } from "vitest";

const handleFormData = (e: SubmitEvent) => {
  e.preventDefault();
  console.log("e > ", e);
  console.log("e.target > ", e.target);

  const data = new FormData(e.target as HTMLFormElement);
  const value = Object.fromEntries(data.entries());
  console.log("data > ", data);
  console.log("value > ", value);
  return value;
};

it("Should handle a form submit", () => {
  const form = document.createElement("form");
  form.innerHTML = `
        <input name="name" value="Pkmer" />
    `;

  form.onsubmit = (e) => {
    const value = handleFormData(e);
    expect(value).toEqual({ name: "Pkmer" });
  };

  form.requestSubmit();
});
