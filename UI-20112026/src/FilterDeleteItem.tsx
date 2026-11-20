import { useState } from "react";

export default function FilterDeleteItem() {
  const [items, setItems] = useState<string[]>(["orange", "pineapple", "watermelon", "grape", "mango"]);

  const removeFruitItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };
  return (
    <div>
      {items.map((item, index) => (
        <div key={index}>
          {item}
          <button onClick={() => removeFruitItem(index)}>&times;</button>
        </div>
      ))}
    </div>
  );
}
