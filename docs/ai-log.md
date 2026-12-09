# AI Log

## prompt 
Can you read my test plan and check for anomalies? Everything from the scope to the risk table should inform any data added later to the project from the test onwards.

→ I did paste the whole test.md file which I would not paste here

## What I changed (accepted)

- I updated Section 2 with real price examples (Claw Hammer 13.41, Sledgehammer 17.75, Court Hammer 18.63) instead of the unclear “hammer priced at 51”.
- I clarified Section 3: fixed the “sort before search” risk and replaced the weak negative case with clear negative cases.
- I removed exact API routes/query syntax from test steps and used plain action wording.
- I replaced the unclear “mechanical” example with “saw” (Wood Saw in Hand Saw, Circular Saw in Saw).
- I reworded a lot of the tests to avoid sounding vague. Although some tests are multiple tests inside, like sort, which has many options, I decided to keep them as one test (would wait on feedback from the trainer)
- The case for missing API test: should test the APi test and bunch them together with the UI test.

## What I refused (did not accept)

- I refused live-site checking and told the AI to work from my assumptions.
- I refused keeping the slider-overlap case as a UI test because the UI was fine; I had that case removed.
- I refused unclear/extra wording and pushed for simpler, direct test wording.
