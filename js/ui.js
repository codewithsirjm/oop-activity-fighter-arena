function initUI(elements) {
  return {
    update(game) {
      const p1 = game.getPlayer1();
      const p2 = game.getPlayer2();
      const now = performance.now();

      setHealth(elements.p1Health, elements.p1HpText, p1.getHealth());
      setHealth(elements.p2Health, elements.p2HpText, p2.getHealth());

      placeFighter(elements.fighterP1, p1);
      placeFighter(elements.fighterP2, p2);

      setAnimClass(elements.fighterP1, p1, now);
      setAnimClass(elements.fighterP2, p2, now);

      if (game.isOver()) {
        const winner = game.getWinner();
        elements.statusText.textContent = winner ? `${winner.name} wins!` : 'Draw!';
        elements.overlayText.textContent = winner ? `${winner.name} wins!` : 'Draw!';
        elements.overlay.classList.remove('hidden');
      } else {
        elements.statusText.textContent = 'Fight!';
        elements.overlay.classList.add('hidden');
      }
    },
  };
}

function setHealth(barEl, textEl, hp) {
  barEl.style.width = `${hp}%`;
  textEl.textContent = `${hp} HP`;
}

function shouldFlipFighter(fighter) {
  const artFacing = fighter.artFacing ?? 1;
  return fighter.facing !== artFacing;
}

function placeFighter(el, fighter) {
  el.style.left = `${fighter.position.x}px`;
  el.style.top = `${fighter.position.y}px`;
  el.style.transform = shouldFlipFighter(fighter) ? 'scaleX(-1)' : 'scaleX(1)';

  const img = el.querySelector('img');
  if (img && fighter.spritePath && img.getAttribute('src') !== fighter.spritePath) {
    img.src = fighter.spritePath;
    img.alt = fighter.name;
  }

  if (fighter.attackStyle === 'ranged') {
    el.classList.add('attack-ranged');
    el.classList.remove('attack-melee');
  } else if (fighter.attackStyle === 'melee') {
    el.classList.add('attack-melee');
    el.classList.remove('attack-ranged');
  }
}

function setAnimClass(el, fighter, now) {
  el.classList.toggle('attacking', fighter.attackAnimUntil > now);
  el.classList.toggle('hit', fighter.hitFlashUntil > now);
}
