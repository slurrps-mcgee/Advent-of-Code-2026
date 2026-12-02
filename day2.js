  const input = `brgvvbbrbvgbgbrggoogrrrgvborrbrrrogrvbgobrrrgrbgrbvgrvrrgbbbrgrvgbrgbbgoogbrgggrvrrrrrrvrbbogbbbvroovgrggvobrgbrorbogorbbbovoorogrrbgvrgrrroobrvrorrgggvbovbrbgrgbroovrogogrbgbvgoggvobgrvbvgoogroorgbrrvvrbgrgvovbgggvooorgrrvbbrbgbgbbrogogbovrrbborvrgogrogovrrbvrgrbggrrggggrbgbrvogbggrvgvrrbobrovgvbrvgbrobrrrrrbgrrbvrogrboogrorrbvbgrggrrbrrbborrrbgvgrbrgogvorrgbbgbgobvgrgbbggrrbrrbggrvgggvrovrroggrorrrvgrvovvvrrbbbrbrvbbvrrorgborbbgrggrbvvgvbbbgrbgoovvbgbvgogovrvrgggbggrorgggrrbboboobogrbbrrvgrbgbbvrbrogogbgrbbgvgorogbvgrgobvrvgooovrgovgrvgrgvbbbvggggrrrggoobvvvvrorvbgogrrbgbbrgvgrvbvggogbogvrrgrvobborvbrorborbrvgrrrroggggvggvgggbgbvbbrooggvgbbovrovrbrrroogobvobrvrggvgogororbggoobggbbooboovrvogorvvbggrbgrbrbgoggbbvrogoorogrgbbggorgbggggogbovrrgrbrobrgroobbggbgbrrgrrrbgbrgbbrvggrbvgroogrrrrrbbrgvgvgorovvvobbgoobovvrvgobroggbgbgbbbvrggbgorogogvrgggoboogvvvrrbbogorgrgrrorrrgrrrrvrgbrbbgrrgvggvogogbvororrrobggrrogovbbrobogbbovrrgrgvgrrrorvgbrbbgbgrvorrrbvoovrggbvbgrgvrorvobvgrrgvgrrovbrbgvbbobgrggogbborrrrbrrbbgogovrrrogoggrovrrgrrvgvggvgrobbobvoovrggo`;

  const colors = ['r', 'o', 'y', 'g', 'b', 'v'];
  let currentIndex = 0; // Starts at 'r'
  let totalDistance = 0;

  var inputArray = Array.from(input.split(""));

  //Optional optimal distance
  inputArray = rearrange(inputArray);

  inputArray.forEach((input) => {
    const nextIndex = colors.indexOf(input);
    if (nextIndex !== -1) {
      let step = (nextIndex - currentIndex + 6) % 6;
      if (step === 0) step = 6; // Must advance to the next matching waypoint
      
      totalDistance += step;
      currentIndex = nextIndex;
    }
  });

totalDistance

function rearrange(input) {
  const priorityOrder = ['r', 'v', 'b', 'g', 'y', 'o'];
  
  // 2. Sort the array in-place based on the optimal priority order
  input.sort((a, b) => priorityOrder.indexOf(a) - priorityOrder.indexOf(b));
  
  return input;
};
