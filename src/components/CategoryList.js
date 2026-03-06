import React from 'react';
import '../styles/CategoryList.css';

const CategoryList = ({ onCategorySelect }) => {
  const categories = [
    { id: 1, name: 'Upper Body' },
    { id: 2, name: 'Lower Body' },
    { id: 3, name: 'Core' },
    { id: 4, name: 'Cardio' },
  ];

  return (
    <div className="category-list">
      {categories.map((category) => (
        <button
          key={category.id}
          onClick={() => onCategorySelect(category)}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryList;