type CategoryFilterProps = {
  categories: string[];
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  loading: boolean;
};

const CategoryFilter = ({
  categories,
  selectedCategory,
  onSelectCategory,
  loading,
}: CategoryFilterProps) => {
  if (loading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="h-10 bg-gray-300 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <nav className="space-y-2">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onSelectCategory(category)}
          className={`block w-full text-left px-4 py-3 rounded transition-colors capitalize ${
            category === selectedCategory
              ? "text-pink-400 font-medium"
              : "text-black hover:text-pink-400"
          }`}
        >
          {category}
        </button>
      ))}
    </nav>
  );
};

export default CategoryFilter;
