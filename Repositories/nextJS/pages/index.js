import Head from "next/head";
import { useState } from "react";
import styles from "./index.module.css"


export default function Home() {

  const [count, setCount] = useState(0);
  const [animalInput, setAnimalInput]= useState("");
  const [result, setResult]= useState();

async function onSubmit(e){
    e.preventDefault()
    try {
      // Validate input
      if (!animalInput.trim()) {
        alert("Please enter an animal type");
        return;
      }

      console.log('Submitting form with animal:', animalInput);
      if(count === 10){
        alert("You've reached the maximum limit of 10 name generations!");
        return;
      }

      console.log('Making POST request to /api/generate');
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ animal: animalInput }),
      });

    console.log('Response status:', response.status);
    const data = await response.json();
    console.log('Response data:', data);
    
    if(response.status !== 200){
      throw data.error || new Error(`Request failed with status ${response.status}`);
    }
    
    setResult(data.result);
    setCount(count + 1);
    setAnimalInput("");
  } catch(error){
    console.error(error);
    alert(error.message);
  }
} 

  return (
    <>
    <div className={styles.body} >
      <Head>
        <title>Create Next App</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
        <main className={styles.main}>
        <img 
          src="/favicon.ico" className={styles.icon}
        />
        
        <h3 style={{ marginBottom: "20px" }}> Name My Pet</h3>
        <p style={{ marginBottom: "20px" }}> You've used this app {count} times </p>
        <form onSubmit={onSubmit}>  
          <input 
            type="text" 
            name="animal" 
            value={animalInput} 
            onChange={(e) => setAnimalInput(e.target.value)}
            placeholder="Enter an animal"
            required 
          />
          <button 
            type="submit"
            disabled={!animalInput.trim()}
          >
            Generate Names
          </button>

        </form>
        <div className={styles.result}> {result} </div> 
        </main>
    </div>
    </>
  );
}

