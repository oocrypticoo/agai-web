export const splitStringWord = (inputString: string) => {
  const characters: string[] = [];
  const regex = /\w+|[^\s\w]/g;

  let match;
  while ((match = regex.exec(inputString)) !== null) {
    characters.push(match[0]);
  }

  return characters;
};
