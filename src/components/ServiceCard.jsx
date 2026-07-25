function ServiceCard({ image, title, description }) {
    return (
      <div className="group overflow-hidden rounded-2xl bg-white shadow-lg hover:shadow-2xl transition duration-500">
  
        <div className="overflow-hidden h-60">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover group-hover:scale-110 transition duration-700"
          />
        </div>
  
        <div className="p-8">
  
          <h3 className="text-2xl font-bold mb-4">
            {title}
          </h3>
  
          <p className="text-gray-600 leading-7">
            {description}
          </p>
  
        </div>
  
      </div>
    );
  }
  
  export default ServiceCard;