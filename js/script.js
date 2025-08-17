const data = [
  {
    img: "../img/sedan.svg",
    title: "Sedans",
    desc: "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.",
    btn: "Learn More"
  },
  {
    img: "../img/suv.svg",
    title: "SUVs",
    desc: "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.",
    btn: "Learn More"
  },
  {
    img: "../img/luxury.svg",
    title: "Luxury",
    desc: "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.",
    btn: "Learn More"
  }
];
const colors = ["#E28525", "#016972", "#00403F"];

const cards = document.createElement("div")
cards.style.display = "flex"
cards.style.justifyContent = "center"
document.body.append(cards)

data.forEach((item, idx) => {
  const img = document.createElement("img");
  img.src = item.img;
	img.style.marginTop = "49px";
	img.style.marginLeft = "49px";
  img.style.width = "64px";
  img.style.height = "40px";

  const h1 = document.createElement("h1");
  h1.textContent = item.title;
  h1.style.marginLeft = "49px";
  h1.style.width = "99px";
  h1.style.height = "48px";
  h1.style.color = "rgba(242, 242, 242, 1)";
  h1.style.fontSize = "48px";
  h1.style.fontWeight = "600";
	h1.style.fontFamily = "'Big Shoulders Display', cursive, sans-serif"


  const p = document.createElement("p");
  p.textContent = item.desc;
	p.style.marginLeft = "49px";
	p.style.width = "212px"
	p.style.color = "rgba(255, 255, 255, 1)"
	p.style.opacity = "0.75"
	p.style.fontSize = "15px";
	p.style.marginTop = "25px";
  p.style.fontWeight = "400";
	p.style.fontFamily = "'Lexend Deca', sans-serif"

  const button = document.createElement("button");
  button.textContent = item.btn;
	button.style.marginLeft = "49px";
	button.style.color = colors[idx]
	button.style.width = "146px"
	button.style.height = "48px"
	button.style.marginTop = "83px"
	button.style.borderRadius = "20px"
	button.style.border = "none"
	button.style.fontFamily = "'Lexend Deca', sans-serif"

  const card = document.createElement("div");
  card.append(img, h1, p, button);
	card.style.width = "307px"
	card.style.height = "500px"

  card.style.background = colors[idx];
  card.style.borderRadius = "12px";
  cards.append(card);
});

