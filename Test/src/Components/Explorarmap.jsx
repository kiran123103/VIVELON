
import Explorar from "./Explorar";
import ExplorarCard from "./ExplorarCard";

const Explorarmap = () => {
  return (
    <section className="py-20  mx-auto">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="">
          <h2 className="text-5xl text-green-800 font-semibold">
            Explorar por objetivo
          </h2>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-2 mt-10 cursor-pointer 
                       lg:grid-cols-4 gap-5 lg:px-16">
          {Explorar.map((item) => (
            <ExplorarCard
              key={item.id}
              name={item.name}
              image={item.image}
          />
          ))}
          
        </div>
      </div>
    </section>
  );
};

export default Explorarmap;
