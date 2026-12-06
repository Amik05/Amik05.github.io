const OtherContent = () => {
  return (
    <div className="flex items-center justify-center px-8 py-6">
      {/* data-car: the solitaire easter egg draws this gif */}
      <img
        data-car
        src="/rotatingCar.gif"
        alt="spinning car"
        className="w-48 sm:w-64"
      />
    </div>
  );
};

export default OtherContent;
