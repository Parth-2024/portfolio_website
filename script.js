{
  // Positions are percentages of the 800 x 640 drawing: left, top, width, height.
  const things = [
    ['auto-rickshaw', [4, 61, 31, 34], "An auto-rickshaw is parked at the kerb, green below and yellow on top. Nobody is in the driver's seat."],
    ['tea stall', [70, 54, 28, 41], 'A tea seller stands behind a wooden stall with a striped awning. A kettle and three glasses are on the counter.'],
    ['kite', [8, 7, 17, 25], 'A yellow and teal kite is high in the evening sky, with its tail trailing to the left.'],
    ['palace windows', [38, 17, 25, 38], 'Rows of small arched windows climb a pink sandstone front, like the Hawa Mahal in Jaipur.'],
    ['sleeping dog', [42, 85, 19, 13], 'A brown dog is asleep on the road ahead of you. There is room to walk around it.']
  ];
  const $ = id => document.getElementById(id);
  const hear = $('hear');
  const speech = window.speechSynthesis;
  let current = 0;

  const place = (el, [left, top, width, height]) =>
    Object.assign(el.style, { left: left + '%', top: top + '%', width: width + '%', height: height + '%' });

  const stop = () => { if (speech) speech.cancel(); hear.textContent = 'Hear it'; };

  const show = i => {
    current = i;
    stop();
    place($('finder'), things[i][1]);
    $('caption').textContent = things[i][2];
  };

  things.forEach(([name, box], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Describe the ' + name);
    place(b, box);
    b.addEventListener('click', () => show(i));
    $('spots').append(b);
  });
  show(0);

  $('next').addEventListener('click', () => show((current + 1) % things.length));

  if (!speech) hear.hidden = true;
  hear.addEventListener('click', () => {
    if (speech.speaking) return stop();
    const line = new SpeechSynthesisUtterance(things[current][2]);
    line.lang = 'en-IN';
    line.onend = () => { if (!speech.speaking) hear.textContent = 'Hear it'; };
    line.onerror = line.onend;
    speech.speak(line);
    hear.textContent = 'Stop';
  });

  const copy = $('copy');
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('parthjain2005@gmail.com');
      copy.textContent = 'Copied';
    } catch {
      copy.textContent = 'Select the address to copy it';
    }
    setTimeout(() => { copy.textContent = 'Copy address'; }, 2500);
  });
}
