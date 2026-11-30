function createLocalStorage(dataObj) {
  //data list is imported
  //loop begins.
  for (let i = 0; i < dataObj.length; i++) {
    //since each name has an individual array a loop is created to get each one and check if it exists
    //if it does not exist one is created and an empty array is made for it
    // const addIn = [""];
    // dataObj[i].listItems = [...dataObj[i].listItems, ...addIn];
    localStorage.setItem(
      dataObj[i].title,
      JSON.stringify(dataObj[i].listItems),
    );
  }

  return dataObj;
}

export default createLocalStorage;
