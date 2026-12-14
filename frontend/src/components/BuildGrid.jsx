import BuildCard from './BuildCard';

function BuildGrid({ builds }) {
  return (
    <div className="builds-grid">
      {builds.map((build) => (
          <BuildCard key={build.name} build={build} />
        ))}
    </div>
  );
};

export default BuildGrid;