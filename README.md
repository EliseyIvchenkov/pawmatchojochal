# PawMatch Ojochal · Team 4 · Zero to Hero

PawMatch helps stray animals find a forever home. It's for people in Ojochal who want to adopt, report a stray or volunteer, and for the rescuers who help them.

Built by Elisey and Leon.

## What we solve
PawMatch helps stray animals find a forever home.

For example:
- **Shauna, an independent rescuer, told us:** "So my biggest challenges that I am facing as an independent rescuer is donations and foster homes."
- **Found a stray that needs a home:** You see a hurt dog on the road. On PawMatch you say where it is and add a photo. The team gets an email.
- **Lester, 25 (our persona), wants a forever friend.** PawMatch helps him find a pet that needs a home.

## How we built it
**Tools:** Lovable, Web3form for receiving emails, Gmail. Payment donations coming soon.

**What we gave the AI:** Our PRD, our hand drawn mockups, and pictures of real animals available for adoption.

**What the AI got wrong:** At first we didn't know when someone requested an animal for adoption.

## How it works inside
**What people see:** Adopt a Pet, Report a Stray, Become a Volunteer.

**The rules:** When someone requests an animal, they fill in the form, and our team gets an email with their contact information. Then we respond.

**The data:** The photos are in Lovable's cloud storage. For now we manually update new and adopted animals. Form requests are saved in a database.

**Where it lives:** https://pawmatchojochal.lovable.app/, deployed through Lovable.

**AI inside:** Not yet. We plan to add AI to share stray animal stories with the community.

## What we learned and next steps
**Who tried it, and what we changed:** A friend tried it and adopted an animal, but we didn't know about it. So we introduced Web3form to capture requests, and fixed this big flaw.

**What works:** The website works, and you can foster an animal through it. We have real available animals on our website, with their pictures.

**What's still broken:** Donations.

**Next steps:** We plan to connect Shauna's GoFundMe, and use AI to help tell stories of local stray kittens and puppies.

## Try it
Live link: https://pawmatchojochal.lovable.app/

Our presentation: https://docs.google.com/presentation/d/1ZbydstzKeyk2OQODnlWDQBiZAm9pQHABdom2I7pY-gs/edit



# Pawmatchojochal

Start building me an app with This

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://pawmatchojochal.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/71af679a-1e9b-4ac9-964b-0431c869ba4b).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
