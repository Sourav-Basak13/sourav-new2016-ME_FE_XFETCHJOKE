const fetchJoke = async () => {
  const url = "https://official-joke-api.appspot.com/random_joke";
  
  const response = await fetch(url, {
    method: "get",
    Headers: { 
      "Content-Type": "application/json",
    },
  }); // Note: we remove the .then((res) => res.json()) here to check 'response' first

  // CRITICAL FIX: Check if the response was successful (status 200-299)
  if (!response.ok) {
    // If not successful, throw an error to trigger the catch block in onFetch
    throw new Error(`HTTP error! status: ${response.status}`);
  }
  
  // Only parse the JSON if the response was successful
  const jokeData = await response.json(); 
  return jokeData;
};

const onFetch = async () => {
  const question = document.querySelector(".question");
  const result = document.querySelector(".result");
  const error = document.querySelector(".error");
  const btn = document.querySelector("button");
  const retryLink = document.querySelector("a"); 
  const instruction = document.querySelector(".text:not(.question)");

  // 1. Start Loading State
  btn.textContent = "Fetching..."; 
  btn.disabled = true;
  instruction.style.display = "none";

  try {
    const jokeResponse = await fetchJoke(); 

    // 3. Success State
    result.style.display = "block";
    result.textContent = jokeResponse?.punchline;
    question.textContent = jokeResponse?.setup;
    question.style.display = "block";
    error.style.display = "none";
    retryLink.style.display = "none";
    
    // Set button text back on success
    btn.textContent = "Fetch joke"; 
    
  } catch (err) {
    // 4. Error State (This block is now reliably hit on 500 status codes)
    question.style.display = "none";
    result.style.display = "none";
    
    // This ensures the error message becomes visible and fixes the test
    error.style.display = "block"; 
    retryLink.style.display = "block";
    
    // Set button text to "Try again" on error to match the test assertion
    btn.textContent = "Try again";
    
  } finally {
    // 5. End Loading State
    btn.disabled = false;
  }
};