
import { useState } from 'react';

function ToggleButton() {
  const [isOn, setIsOn] = useState(true);

  const toggle = () => {
    setIsOn(!isOn);
  };

  return (
    <div>
      <button onClick={toggle}>
        {isOn ? 'ON' : 'OFF'}
      </button>

      <p>
        {isOn ? 'The button is ON' : 'The button is OFF'}
      </p>
    </div>
  );
}

export default ToggleButton;
