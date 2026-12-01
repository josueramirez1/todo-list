function createLocalStorage(dataObj) {
  for (let i = 0; i < dataObj.length; i++) {
    localStorage.setItem(
      dataObj[i].title,
      JSON.stringify(dataObj[i].listItems),
    );
  }

  return dataObj;
}

export default createLocalStorage;
