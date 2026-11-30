function createLocalStorage(dataListObj) {
  //data list is imported
  //loop begins.
  for (let i = 0; i < dataListObj.length; i++) {
    //since each name has an individual array a loop is created to get each one and check if it exists
    //if it does not exist one is created and an empty array is made for it
    const addIn = [""];
    dataListObj[i].listItems = [...dataListObj[i].listItems, ...addIn];
    localStorage.setItem(
      dataListObj[i].title,
      JSON.stringify(dataListObj[i].listItems),
    );
  }

  return dataListObj;
}

export default createLocalStorage;
