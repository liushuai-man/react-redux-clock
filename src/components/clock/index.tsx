import React from 'react';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store/index'; 

const Clock: React.FC = () => {
  const count = useSelector((state: RootState) => state.counter.value);

  // 计算旋转角度和速度
  const rotation = count * 30; // 每单位计数旋转30度
  const speed = (Math.abs(count) - 1) / Math.abs(count); // 速度随计数绝对值变化

  return (
    <div className="clock-container">
      <div className="clock">
        <div
          className="hand"
          style={{
            transform: `translateX(-50%) translateY(-100%) rotate(${rotation}deg)`,
            transition: `transform ${speed}s linear`,
            transformOrigin: 'bottom center',
            left: '50%',
            position: 'absolute',
            bottom: '50%',
  
          }}
        />
      </div>
    </div>
  );
};

export default Clock;
