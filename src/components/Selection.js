
import React, { useState } from "react";

const Selection = ({ applyColor }) => {
  const [selectionStyle, setSelectionStyle] = useState({});

  return (
    <div
      
      className="fix-box"
      style={selectionStyle}
      onClick={() => applyColor(setSelectionStyle)}
    ></div>
  );
};

export default Selection;