export default function StudentWork() {
  const name = 'Mekonnen';
  const age = 30;
  const hobbies = ['runing', 'Reading', 'Coding'];
  return (
    <div>
      <h1> About Me </h1>
      <p>
        {' '}
        Hi, my name is{name}. I am{age} years old I enjoy learning , growing ,
        and serving others.{' '}
      </p>
      <h2>My Hobbies</h2>
      <ul>
        {hobbies.map((hobby, index) => (
          <li key={index}> {hobby}</li>
        ))}
      </ul>
    </div>
  );
}
