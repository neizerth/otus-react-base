function Person(props) {
  const { name, age, city } = props;
  // const name = props.name;
  
  return (
    <div>
      <h1>Person</h1>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
}

export default Person;