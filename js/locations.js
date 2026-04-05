// Canonical map locations in source-image pixels.
(function () {
  var G = (window.Game = window.Game || {});

  G.LOCATIONS = {
    Fujairah: {
      name: "Fujairah",
      country: "United Arab Emirates",
      description:
        "A quiet deepwater port on the Gulf of Oman. Tankers top off here before entering the strait.",
      labelSide: "left",
      x: 3080,
      y: 1667,
      entryRowBias: -4,
      boardCrop: {
        x: 3098,
        y: 1578,
        w: 986,
        h: 721,
      },
      framing: {
        panX: 0,
        panY: 0,
      },
    },
    Dubai: {
      name: "Dubai",
      country: "United Arab Emirates",
      description:
        "The Gulf's glittering trade hub. High traffic and deep pockets.",
      labelSide: "right",
      x: 2822,
      y: 1669,
    },
    "Abu Dhabi": {
      name: "Abu Dhabi",
      country: "United Arab Emirates",
      description:
        "Oil wealth made concrete. The capital moves slower than Dubai but ships twice the crude.",
      labelSide: "right",
      x: 2626,
      y: 1826,
    },
    "Bandar Abbas": {
      name: "Bandar Abbas",
      country: "Iran",
      description:
        "Iran's largest commercial port, right at the narrowest point of the strait.",
      labelSide: "left",
      x: 3082,
      y: 1166,
    },
    Muscat: {
      name: "Muscat",
      country: "Oman",
      description: "An ancient harbour sheltered by rocky cliffs.",
      labelSide: "right",
      x: 3573,
      y: 2046,
    },
    Doha: {
      name: "Doha",
      country: "Qatar",
      description: "LNG capital of the world.",
      labelSide: "right",
      x: 1931,
      y: 1632,
    },
    Dammam: {
      name: "Dammam",
      country: "Saudi Arabia",
      description:
        "Saudi Arabia's eastern oil artery. Supertankers queue for days to load up at Ras Tanura.",
      labelSide: "left",
      x: 1584,
      y: 1357,
    },
    Kuwait: {
      name: "Kuwait",
      country: "Kuwait",
      description:
        "The far end of the Gulf. A long haul from the strait, but the contracts pay well.",
      labelSide: "left",
      x: 1089,
      y: 664,
    },
    Bushehr: {
      name: "Bushehr",
      country: "Iran",
      description:
        "Iran's northern Gulf port, home to a naval base and a nuclear power plant.",
      labelSide: "right",
      x: 1774,
      y: 751,
    },
    Bahrain: {
      name: "Bahrain",
      country: "Bahrain",
      description:
        "A tiny island kingdom and home to the US Fifth Fleet. Busy and well-connected.",
      labelSide: "below",
      x: 1700,
      y: 1417,
    },
  };
})();
