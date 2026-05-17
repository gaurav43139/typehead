import "./styles.css";
import { useState, useEffect } from "react";

const dataList = ["apple", "and", "angular", "ant", "atlys"];

export default function App() {
  const [text, setText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");
  const [newList, setNewList] = useState([]);
  const [selectedIndex, setSelectedIndex] = useState(-1);

  useEffect(() => {
    if (!text) {
      setNewList([]);
      return;
    }

    const tid = setTimeout(() => {
      setDebouncedText(text);
    }, 500);

    return () => clearTimeout(tid);
  }, [text]);

  useEffect(() => {
    const filtered = dataList.filter((item) =>
      item.toLowerCase().includes(debouncedText.toLowerCase())
    );

    setNewList(filtered);
  }, [debouncedText]);

  function handleKeyDown(e) {
    // Arrow Down
    if (e.key === "ArrowDown") {
      setSelectedIndex((prev) => (prev < newList.length - 1 ? prev + 1 : prev));
    }

    // Arrow Up
    else if (e.key === "ArrowUp") {
      setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
    }

    // Enter
    else if (e.key === "Enter") {
      if (selectedIndex >= 0) {
        setText(newList[selectedIndex]);
        setNewList([]);
      }
    }
  }

  return (
    <div className="App">
      <input
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSelectedIndex(-1);
        }}
        onKeyDown={handleKeyDown}
      />

      <div>
        {newList.map((item, index) => (
          <p
            key={index}
            style={{
              background: index === selectedIndex ? "lightgray" : "white",
            }}
          >
            {item}
          </p>
        ))}
      </div>
    </div>
  );
}
