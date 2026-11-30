import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronRight, Settings, Sliders, Activity, ChevronDown, Lock, FileText } from 'lucide-react';
import { Clients } from '../../shared/components/home/Home';
import { ProductBenefitsSection } from '../about/AboutUs';
const productData = {
  "DECADE RESISTANCE BOX": {
    heroTitle: "Decade Dial Resistance Box",
    heroSubtitle: "Precision instrument for accurate resistance measurement, calibration and laboratory testing with reliable performance.",
    badge: "Precision Instruments",
    icon: <Sliders className="w-6 h-6 text-cyan-400" />,
    image: "/demo/DECADE RESISTANCE BOX.PNG",
    features: [
      "Resistors: MANGANIN WIRES wound in Bifilar Fashion Non-Inductive Winding for Less Self Capacitance",
      "Accuracy: Individual Resistors Checked upto 0.1% and then mounted to silver Contact Switches",
      "Wattage: 0.5 Watts",
      "Switches: With Silver Contacts for minimal contact resistance. Double spring snap action for perfect locking in position. Diallyl Phthalate Wafers to withstand high temperatures and has very high Insulation resistance.",
      "Life Cycle of switches: Minimum 10000 operations",
      "Panel: hylam / aluminium anodized.",
      "Cabinet: polished wooden / powder coated metal cabinets",
      "The instrument is very compact and easy to use."
    ],
    modelsTitle: "Available in following models",
    models: [
      { category: "MEGOHM BOXES", image: "/demo/dial-decade-resistance-box/Six-Dial-Decade-Resistance-Box.png", items: ["TK 145A - in steps of (MFR1%) 0.1 MEG", "TK 145B - in steps of (MFR1%) 1 MEG"] },
      { category: "SINGLE DIAL", image: "/demo/Decade Capacitance Box/Single Dial Decade Capacitance Box.png", items: ["TK 150A - in steps of 0.01 OHMS", "TK 150B - in steps of 0.1 OHMS", "TK 150C - in steps of 1 OHMS", "TK 150D - in steps of 10 OHMS", "TK 150E - in steps of 100 OHMS", "TK 150F - in steps of 1000 OHMS"] },
      { category: "TWO DIAL", image: "/demo/Decade Capacitance Box/Two Dial Decade Capacitance Box.png", items: ["TK 151A - in steps of 0.01 and 0.1 OHMS", "TK 151B - in steps of 0.1 and 1 OHMS", "TK 151C - in steps of 1 and 10 OHMS", "TK 152A - in steps of 10 and 100 OHMS", "TK 152B - in steps of 100 and 1000 OHMS", "TK 152C - in steps of 1000 and 10000 OHMS"] },
      { category: "THREE DIAL", image: "/demo/Decade Capacitance Box/Three Dial Decade Capicitance Box.png", items: ["TK 153A - in steps of 0.1, 1 and 10 OHMS", "TK 153B - in steps of 1, 10 and 100 OHMS", "TK 153C - in steps of 10, 100 and 1000 OHMS", "TK 153D - in steps of 100, 1000 and 10000 OHMS", "TK 154 - in steps of 0.01, 0.1 and 1 OHMS"] },
      { category: "FOUR DIAL", image: "/demo/dial-decade-resistance-box/Four-Dial-Decade-Resistance-Box.png", items: ["TK 155 - in steps of 1, 10, 100 and 1000 OHMS", "TK 156A - in steps of 0.01, 0.1, 1 and 10 OHMS", "TK 156B - in steps of 0.1, 1, 10 and 100 OHMS", "TK 156C - in steps of 10, 100, 1000 and 10000 OHMS"] },
      { category: "FIVE DIAL", image: "/demo/dial-decade-resistance-box/Five-Dial-Decade-Resistance-Box.png", items: ["TK 157A - in steps of 0.01, 0.1, 1, 10 and 100 OHMS", "TK 157B - in steps of 0.1, 1, 10, 100 and 1000 OHMS", "TK 158 - in steps of 1, 10, 100, 1000 and 10000 OHMS"] },
      { category: "SIX DIAL", image: "/demo/dial-decade-resistance-box/Six-Dial-Decade-Resistance-Box.png", items: ["TK 159A - in steps of 0.01, 0.1, 1, 10, 100 and 1000 OHMS", "TK 159B - in steps of 0.1, 1, 10, 100, 1000 and 10000 OHMS"] }
    ],
    faqs: [
      { question: "What is the typical accuracy of these resistance boxes?", answer: "Individual resistors are meticulously checked up to 0.1% accuracy before being mounted." },
      { question: "Are the windings non-inductive?", answer: "Yes, we use Manganin (SWG 25) wound in a Bifilar fashion to ensure non-inductive winding for extremely low self-capacitance." },
      { question: "What is the wattage rating?", answer: "The standard wattage rating across our decade resistance boxes is 0.5 Watts." },
      { question: "How durable are the switches?", answer: "Our switches feature silver contacts and a double spring snap action. They are tested for a minimum life cycle of 10,000 operations." }
    ]
  },
  "DECADE CAPACITANCE BOX": {
    heroTitle: "Decade Dial Capacitance Box",
    heroSubtitle: "Professional grade capacitance substitution boxes with self-cleaning mechanism and highly stable metallised polyester capacitors.",
    badge: "Testing & Measurement",
    icon: <Settings className="w-6 h-6 text-cyan-400" />,
    image: "/demo/Decade Dial Capacitance Box.png",
    features: [
      "Switches : Silver contact for Long Life and Trouble Free Operations",
      "Self Cleaning Mechanism",
      "Minimum 10000 Operations",
      "Capacitors : Metallised Polyester Capacitors for 0.01, 0.1 and 1.0 MFD",
      "Silvered Mica Capacitors for 0.001 and 0.0001 ranges",
      "Panel : Aluminium Anodized or Hylam",
      "Cabinet : Well polished Wooden or Powder coated Metal"
    ],
    modelsTitle: "Available in following models",
    models: [
      { category: "SINGLE DIAL", image: "/demo/Decade Capacitance Box/Single Dial Decade Capacitance Box.png", items: ["104A - in steps of 0.0001 MFD", "104B - in steps of 0.001 MFD", "104C - in steps of 0.01 MFD", "105 - in steps of 0.1 MFD", "106 - in steps of 1.0 MFD"] },
      { category: "TWO DIAL", image: "/demo/Decade Capacitance Box/Two Dial Decade Capacitance Box.png", items: ["107A - in steps of 0.0001 and 0.001 MFD", "107B - in steps of 0.001 and 0.01 MFD", "107C - in steps of 0.01 and 0.1 MFD", "107D - in steps of 0.1 and 1.0 MFD"] },
      { category: "THREE DIAL", image: "/demo/Decade Capacitance Box/Three Dial Decade Capicitance Box.png", items: ["108 - in steps of 0.01, 0.1 and 1.0 MFD", "109A - in steps of 0.001, 0.01 and 0.1 MFD", "109B - in steps of 0.0001, 0.001 and 0.01 MFD"] },
      { category: "FOUR DIAL", image: "/demo/Decade Capacitance Box/Four Dial Decade Capacitance Box.png", items: ["110 - in steps of 0.0001, 0.001, 0.01, 0.1 MFD", "111 - in steps of 0.001, 0.01, 0.1, 1.0 MFD"] },
      { category: "FIVE DIAL", image: "/demo/Decade Capacitance Box/Four Dial Decade Capacitance Box.png", items: ["112 - in steps of 0.0001, 0.001, 0.01, 0.1, 1 MFD"] }
    ],
    faqs: [
      { question: "What types of capacitors are used in these boxes?", answer: "We utilize highly stable Metallised Polyester Capacitors for higher ranges (0.01 to 1.0 MFD) and Silvered Mica Capacitors for precision in lower ranges (0.001 and 0.0001)." },
      { question: "Do the switches require frequent maintenance?", answer: "No, our boxes feature a self-cleaning mechanism with silver contacts designed for long life and trouble-free operations." },
      { question: "What is the expected life cycle?", answer: "The switches are rated for a minimum of 10,000 operations." }
    ]
  },
  "INDUCTANCE COIL": {
    heroTitle: "Inductance Coils",
    heroSubtitle: "High-quality super enamelled copper wire coils for precise inductance measurements in physics laboratories.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/INDUCTANCE COIL.png",
    cardTitleSuffix: "",
    features: [
      "Inductance coils are made of super enamelled copper wires. Wound on plastic bobbins",
      "To provide large inductance coils are wound for 500 and 600 turns with self inductance of about 60 and 80 mH respectively",
      "Mutual inductance for a pair of 500 turns is about 25mH and 30mH for 600 turns",
      "Tappings are also provided to make coils work from 100 to 600 Turns"
    ],
    modelsTitle: "Available Models & Turns",
    models: [
      {
        category: "SELF INDUCTANCE COIL",
        image: "/demo/INDUCTANCE COIL.png",
        items: [
          "500 TURNS - SELF INDUCTANCE ABOUT 60 mH",
          "600 TURNS - SELF INDUCTANCE ABOUT 80 mH",
          "Tappings available from 100 to 600 turns"
        ]
      },
      {
        category: "MUTUAL INDUCTANCE COILS - IN PAIRS",
        image: "/demo/INDUCTANCE COIL.png",
        items: [
          "Construction: Super enamelled copper wire wound on plastic bobbins",
          "Self inductance: About 60 mH for 500 turns and 80 mH for 600 turns",
          "Mutual inductance: About 25 mH for a pair of 500 turns and 30 mH for a pair of 600 turns",
          "Tappings: Available to make coils work from 100 to 600 turns",
          "Model: 163 | Turns: 600 TURNS TAPPED (Pair)",
          "Model: 167 | Turns: 1450 TURNS WITH TAPPINGS AT 500 AND 850 TURNS (Single Coil)"
        ]
      }
    ],
    faqs: [
      { question: "What material is used for the coils?", answer: "The inductance coils are wound using high-quality super enamelled copper wires on durable plastic bobbins." },
      { question: "Are there options with tappings?", answer: "Yes, tappings are provided to allow the coils to work flexibly from 100 to 600 turns." },
      { question: "What is the typical mutual inductance value?", answer: "For a pair of 500 turns, it is approximately 25mH, and for 600 turns, it is about 30mH." }
    ]
  },
  "STANDARD RESISTOR": {
    cardTitleSuffix: "",
    heroTitle: "Standard Resistor",
    heroSubtitle: "We are the top leading company in the industry which is engaged in offering of Terminal Standard Resistor. This Terminal Standard Resistor is known for its smooth functioning.",
    badge: "Precision Instruments",
    icon: <Settings className="w-6 h-6 text-cyan-400" />,
    image: "/demo/STANDARD RESISTOR/Terminal Standard Resistor.png",
    features: [
      "Quality product",
      "Highly reliable",
      "Extensively used",
      "Used for potentiometer experiments",
      "Calibration of milliohm meters",
      "Manganin wires with 0.1% accuracy"
    ],
    modelsTitle: "Available Models",
    models: [
      {
        category: "TERMINAL STANDARD RESISTOR",
        image: "/demo/STANDARD RESISTOR/Terminal Standard Resistor.png",
        items: ["Part Number: 60", "Wattage: 0.5", "Resistance: Standard"]
      },
      {
        category: "FOUR TERMINAL STANDARD RESISTOR",
        image: "/demo/STANDARD RESISTOR/Four Terminal Standard Resistor.png",
        items: ["Used for potentiometer experiments", "Calibration of milliohm meters", "Manganin wires", "0.1% accuracy", "Available from 1 milliohm to 10 ohms", "Part Number: 70", "Item Code: Model-70"]
      }
    ],
    faqs: [
      { question: "What is the accuracy of these standard resistors?", answer: "Our standard resistors use high-grade Manganin wires and are precisely calibrated to offer an accuracy of 0.1%." },
      { question: "What are the common applications for the four-terminal model?", answer: "The Four Terminal Standard Resistor is extensively used for potentiometer experiments and the precise calibration of milliohm meters." },
      { question: "What is the wattage rating?", answer: "The standard wattage for these resistors is 0.5 Watts." }
    ]
  },
  "STANDARD CAPACITOR": {
    cardTitleSuffix: "",
    heroTitle: "Standard Capacitor",
    heroSubtitle: "Precision capacitors for ballistic galvanometer experiments and other laboratory measurements.",
    badge: "Precision Instruments",
    icon: <Settings className="w-6 h-6 text-cyan-400" />,
    image: "/demo/standard capacitor/standard-capacitor.png",
    features: [
      "Capacitors for Ballistic Galvanometer Experiments",
      "Accuracy 5%",
      "Retains minimum of 50% charge after 30 seconds of self leakage"
    ],
    featureTable: [
      { model: "16A", value: "0.1 MFD" },
      { model: "116B", value: "0.2 MFD" },
      { model: "116C", value: "0.3 MFD" },
      { model: "116D", value: "1.0 MFD" },
      { model: "16E", value: "2.0 MFD" },
      { model: "116F", value: "5.0 MFD" }
    ],
    featureTableNote: "Other values against specific orders",
    showModels: false,
    faqs: []
  },
  "MICHELSON INTERFEROMETER": {
    heroTitle: "Michelson Interferometer",
    heroSubtitle: "Precision optical apparatus for studying interference and measuring small changes in optical path length.",
    badge: "Optical Instruments",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: '/demo/MICHELSON’S-INTERFERFEROMETER/MICHELSON’S-INTERFERFEROMETER.png',
    features: [
      "Interferometer provided with 3 scales",
      "Linear scale 0-150 mm, graduated in mm, attached to the bed of the interferometer",
      "Graduated disc (0-100 divisions) may be viewed through a glass window; one division of the graduated head is 0.01 mm",
      "Graduated slow-motion drum (0-100 divisions) fitted on the right-hand side of the interferometer",
      "One division of the slow drum is 0.0001 mm"
    ],
    featureSections: [
      {
        title: "Mechanical Components",
        items: [
          { label: "a)", name: "Bed", description: "Length about 200 mm" },
          { label: "b)", name: "Lead Screw", description: "Lead screw with nut, length 200 mm, pitch 1 mm" },
          { label: "c)", name: "Optical Mirror Mount", description: "Kinematic mirror mounts hold the mirror, which is aligned by screws provided at the rear of the mount" }
        ]
      },
      {
        title: "Optical Components",
        items: [
          { label: "a)", name: "Beam Splitter", description: "" },
          { label: "b)", name: "Compensating Plate", description: "" },
          { label: "c)", name: "Mirrors", description: "2 Nos." }
        ]
      }
    ],
    featureSectionNote: "The beam splitter and compensating plates are covered from the same optically worked glass plate.",
    stickyImage: true,
    showModels: false,
    faqs: []
  },
  "digital Ultrasonic Interferometer": {
    cardTitleSuffix: "ULTRASONIC INTERFEROMETER",
    heroTitle: "Ultrasonic Interferometer - Digital",
    heroSubtitle: "For Liquids, Microprocessor Based, Model BL-03 D",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/Ultrasonic Interferometer - Digital.png",
    featuresTitle: "Apparatus Consisting of",
    features: [
      "Microprocessor based Frequency Generator 1, 2, 3, 4 & 5 MHz",
      "Single Measuring Cell for all frequencies",
      "Connecting Cable"
    ],
    modelsTitle: "Salient Features & Models",
    models: [
      {
        category: "MODEL BL-03 D",

        image: "/demo/Ultrasonic Interferometer - Digital.png",
        items: [
          "Digital Display of Frequency",
          "Digital Micrometer of 0.001 mm Least Count",
          "Provision to vary frequency using micro switches",
          "Large Meter to view the maxima & minima",
          "Excellent repeatability",
          "Jacket for water circulation to maintain constant temperature",
          "Very Small amount of liquid required",
          "Easy tuning of Adjustment & Gain"
        ]
      }
    ],
    faqs: [
      { question: "What frequencies are supported by the generator?", answer: "The microprocessor-based frequency generator supports 1, 2, 3, 4, and 5 MHz, all utilizing a single measuring cell." },
      { question: "How does the device maintain temperature stability?", answer: "It includes a specially designed jacket for water circulation, which helps maintain a constant and stable temperature during precise measurements." },
      { question: "How much liquid is required for testing?", answer: "The measuring cell is highly efficient and requires only a very small amount of liquid to perform accurate readings." }
    ]
  },
  "analog Ultrasonic Interferometer": {
    cardTitleSuffix: "ULTRASONIC INTERFEROMETER",
    heroTitle: "Ultrasonic Interferometer - Analog",
    heroSubtitle: "For Liquids, Analog Micrometer LC 0.01mm, Model BL-03",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/trasonic Interferometer - Analog.png",
    features: [
      "Frequency Generator 1, 2, 3, 4 & 5 MHz",
      "Single Measuring Cell for all frequencies",
      "Connecting Cable"
    ],
    modelsTitle: "Salient Features & Models",
    models: [
      {
        category: "MODEL BL03 (Analog)",
        image: "/demo/trasonic Interferometer - Analog.png",
        items: [
          "Analog Micrometer LC 0.01mm",
          "Provision to vary frequency using micro switches",
          "Large Meter to view the maxima & minima",
          "Excellent repeatability",
          "Jacket for water circulation to maintain constant temperature",
          "Very Small amount of liquid required",
          "Easy tuning of Adjustment & Gain"
        ]
      }
    ],
    faqs: [
      { question: "What frequencies are supported by the generator?", answer: "The frequency generator supports 1, 2, 3, 4, and 5 MHz, all utilizing a single measuring cell." },
      { question: "How does the device maintain temperature stability?", answer: "It includes a specially designed jacket for water circulation, which helps maintain a constant and stable temperature during precise measurements." },
      { question: "What is the least count of the micrometer?", answer: "The analog micrometer provided with this model has a least count (LC) of 0.01mm." }
    ]
  },
  "HALL EFFECT": {
    cardTitleSuffix: "",
    heroTitle: "Hall Effect",
    heroSubtitle: "Our range of products include Electro Magnet For Hall Effect and Hall Effect Apparatus. We are a well-known organization engaged in offering high-quality instruments.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/hall-effect.png",
    featuresTitle: "General Features",
    features: [
      "Manufactured by using premium quality material",
      "Advance technology for precise measurements",
      "Available at market feasible prices"
    ],
    showKeySpecialization: false,
    modelsTitle: "Available Models",
    models: [
      {
        category: "Electromagnet",
        image: "/demo/banner/product/Hall Effect Apparatus.png",
        items: [
          "Model Name/Number: 39EM",
          "Field strength: 11 k.Gauss (1.1 Tesla) at a 10 mm air gap",
          "Current: 5 A",
          "Pole pieces: 57 mm dia, tapered ends; maximum air gap 60 mm",
          "Coils: 2 coils, each of 6 ohm",
          "Power supply required: 60 V, 5 A DC"
        ]
      },
      {
        category: "Power Supply",
        image: "/demo/hall-effect.png",
        items: [
          "Required supply: 60 V, 5 A DC",
          "Provides DC power for the Hall Effect electromagnet",
          "Supports stable field generation during measurements"
        ]
      },
      {
        category: "Hall Effect Power Source",
        image: "/demo/hall-effect.png",
        items: [
          "Model: 39HEA",
          "Constant current power source for crystal under test",
          "Maximum current up to 10mA",
          "3 1/2 digit digital meter",
          "Selector switch to read voltage and current"
        ]
      },
      {
        category: "Gauss Meter",
        image: "/demo/GAUSS-METER/GAUSS-METER.png",
        detailTitle: "GAUSS METER",
        items: [
          "Measurement Modes: Gauss",
          "Range: 19999 Gauss",
          "Resolution: 1 Gauss",
          "Accuracy: ± 1.0% + 1 digit",
          "Display: 3 ½ Digit LED",
          "Sensor: InAs Probe (Transverse)"
        ]
      },
      {
        category: "Quinke Tube",
        image: "/demo/hall-effect.png",
        items: [
          "Demonstrates magnetic susceptibility of liquids using Quincke's method",
          "Observe liquid-level displacement in a non-uniform magnetic field",
          "Suitable for laboratory demonstrations of magnetic behavior"
        ]
      },
      {
        category: "Guoy Tube",
        image: "/demo/hall-effect.png",
        items: [
          "Demonstrates magnetic susceptibility of solids using Gouy's method",
          "Study the force on a sample in a non-uniform magnetic field",
          "Suitable for laboratory demonstrations of magnetic behavior"
        ]
      }
    ],
    faqs: [
      { question: "What is the maximum current for the Hall Effect Apparatus?", answer: "The maximum current for the crystal under test is up to 10mA." },
      { question: "What is the field strength of the Electro Magnet?", answer: "The Electro Magnet (Model 39EM) provides a field strength of 11 k.Gauss (1.1 Tesla) at a 10 mm air gap." }
    ]
  },
  "LASER": {
    cardTitleSuffix: "",
    heroTitle: "Laser",
    heroSubtitle: "High-precision Laser Diffraction setup including Single & Double Slit configuration designed for comprehensive optical bench experiments.",
    badge: "Optics Equipment",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/Laser.png",
    featuresTitle: "Apparatus Consisting of",
    features: [
      "Laser Diffraction Experiments",
      "Optical Bench 1 meter",
      "4 Riders",
      "Diode Laser",
      "Single Slit & Double Slit",
      "Screen",
      "Grating",
      "Grating Holder"
    ],
    modelsTitle: "Salient Features & Models",
    models: [
      {
        category: "SINGLE & DOUBLE SLIT USING LASER",
        image: "/demo/Laser.png",
        items: [
          "Model Name/Number: LSDS",
          "Laser Source: Diode Laser 2 mW with power supply",
          "Optical Bench: 1 Meter with 2 Rods & 4 Riders",
          "Grating: 2500 lines/inch",
          "Slits: Single & Double with provision to adjust slit width",
          "Screen: White Screen with Graph Sheet"
        ]
      }
    ],
    faqs: [
      { question: "What type of laser source is included?", answer: "The setup includes a Diode Laser of 2 mW along with its dedicated power supply." },
      { question: "Are both single and double slits provided?", answer: "Yes, it includes both single and double slits, featuring a provision to easily adjust the slit width." },
      { question: "What are the specifications of the optical bench?", answer: "The optical bench is 1 meter long and comes equipped with 2 rods and 4 riders." }
    ]
  },
  "TRANSISTOR CHARACTERISTICS": {
    cardTitleSuffix: "",
    heroTitle: "Transistor Characteristic Apparatus",
    heroSubtitle: "Apparatus for studying characteristic curves of PNP transistors in laboratory circuits.",
    badge: "Electronic Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/TRANSISTOR-CHARACTERISTIC-APPARATUS/TRANSISTOR-CHARACTERISTIC-APPARATUS.png",
    featuresTitle: "General Features",
    features: [
      "Apparatus for studying characteristic curves of PNP transistors in Common Emitter mode",
      "Four meters for reading voltage and current fixed in the panel",
      "Meters and controls enclosed in a compact cabinet",
      "Terminals provided for student connections",
      "Built-in power source",
      "Patch cords provided",
      "Model 601 is also available for Common Base mode"
    ],
    showKeySpecialization: false,
    modelsTitle: "Available Models",
    models: [
      {
        category: "MODEL 601",
        image: "/demo/TRANSISTOR-CHARACTERISTIC-APPARATUS/TRANSISTOR-CHARACTERISTIC-APPARATUS.png",
        items: [
          "Apparatus to study characteristic curves of PNP transistor in Common Emitter Mode",
          "Four meters to read voltage and current are fixed in the panel and enclosed in a cabinet",
          "Terminals are provided for students to make the connections",
          "Built-in power source",
          "Patch cords are provided",
          "Common Base mode also available",
        ]
      },
      {
        category: "MODEL 601 PS",
        image: "/demo/TRANSISTOR-CHARACTERISTIC-APPARATUS/TRANSISTOR-CHARACTERISTIC-APPARATUS.png",
        items: [
          "Instrument consists of a transistor mounted on a separate board",
          "Separate power source having outputs for VBE and VCE connections",
          "Requires additional external meters"
        ]
      }
    ],
    faqs: [
      {
        question: "Which transistor configuration is supported?",
        answer: "Model 601 is used for studying PNP transistor characteristics in Common Emitter mode, with Common Base mode also available."
      },
      {
        question: "What is included with Model 601 PS?",
        answer: "Model 601 PS includes a separate transistor board and separate power source outputs for VBE and VCE. External meters are required."
      }
    ]
  },
  "10 WIRE POTENTIOMETER": {
    cardTitleSuffix: "",
    heroTitle: "10 Wire Potentiometer",
    heroSubtitle: "Precision laboratory potentiometer designed for voltage comparison and related experiments.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/10  WIRE  POTENTIOMETER/10  WIRE  POTENTIOMETER.png",
    featuresTitle: "Model 48",
    features: [
      "Ten wires of one meter length",
      "Wires stretched on a wooden frame",
      "Wires soldered to brass plates for minimal contact resistance",
      "Pencil jockey supplied",
      "Superior quality scales"
    ],
    keyCardLayout: true,
    showModels: false,
    faqs: []
  },
  "METER BRIDGE": {
    cardTitleSuffix: "",
    heroTitle: "Meter Bridges",
    heroSubtitle: "Wheatstone and Carey Foster bridges for electrical resistance experiments.",
    badge: "Electrical Instruments",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/METER-BRIDGES/METER-BRIDGES.png",
    modelImageFit: "contain",
    features: [],
    showKeySpecialization: false,
    modelsTitle: "Available Models",
    models: [
      {
        category: "Wheatstone Bridge - MODEL 40",
        image: "/demo/METER-BRIDGES/METER-BRIDGES.png",
        items: [
          "Wheatstone Bridge with Pencil Jockey. Wire Pattern of 100 Cms. All Terminals are soldered for permanent contacts.",
          "Unique Pencil Jockey: Can be slided on the Wire in Horizontal Position. And at the same time shows the reading on the Meter Scale."
        ]
      },
      {
        category: "Carey Foster Bridge - MODEL 41",
        image: "/demo/METER-BRIDGES/METER-BRIDGES.png",
        items: [
          "Wheatstone Bridge has 4 Gaps to be used as Carey Foster and provided with Shorting clamps to be used as metre bridge"
        ]
      }
    ],
    faqs: []
  },
  "FIBRE OPTICS": {
    cardTitleSuffix: "",
    heroTitle: "Fibre Optics Trainer",
    heroSubtitle: "Comprehensive apparatus sets designed for performing fundamental fibre optic experiments like determining Numerical Aperture, Acceptance Angle, and Fibre Loss.",
    badge: "Optical Instruments",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "./Fibre Optics.png",
    featuresTitle: "Experiments to be Performed",
    features: [
      "Determination of Numerical Aperture",
      "Determination of Acceptance Angle",
      "Bending Loss Measurement (FOT2)",
      "Attenuation Measurement (FOT2)"
    ],
    modelsTitle: "Available Models",
    models: [
      {
        category: "FIBRE OPTIC TRAINER",
        image: "./Fibre Optics.png",
        items: [
          "Model Name/Number: FOT1",
          "Fibre optic Light Source 660nM",
          "Fibre optic Cable of 1metre",
          "NA JIG and mandrel"
        ]
      },
      {
        category: "FIBRE OPTIC TRAINER (WITH POWER METER)",
        image: "./Fibre Optics.png",
        items: [
          "Model Name/Number: FOT2",
          "Fibre optic Light Source 660nM",
          "Fibre optic Power Meter",
          "Fibre optic Cables of 1metre and 5m",
          "NA JIG and mandrel",
          "In Line Adapter to connect two cables"
        ]
      }
    ],
    faqs: [
      { question: "What is the wavelength of the light source?", answer: "Both models are equipped with a Fibre Optic Light Source operating at 660nM." },
      { question: "What is the difference between FOT1 and FOT2?", answer: "Model FOT2 includes a Fibre Optic Power Meter, an additional 5m cable, and an In-Line Adapter, allowing for advanced experiments like determining Fibre Loss and Attenuation." }
    ]
  },
  "DIODE ZENOTE": {
    cardTitleSuffix: "",
    heroTitle: "Diode Zenote Apparatus",
    heroSubtitle: "Apparatus for demonstrating semiconductor, Zenote diode and tunnel diode characteristics.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/Diode Characteristics Apparatus.png",
    features: [],
    showKeySpecialization: false,
    modelsTitle: "Available Models",
    models: [
      {
        category: "SEMICONDUCTOR / PN JUNCTION",
        image: "/demo/Diode Characteristics Apparatus.png",
        items: [
          "Model Name/Number: 602 D",
          "Study semiconductor PN-junction diode characteristics."
        ]
      },
      {
        category: "ZENOTE DIODE",
        image: "/demo/Zener-Diode.png",
        items: [
          "Model Name/Number: 602 ZD",
          "Study Zenote diode characteristics."
        ]
      },
      {
        category: "TUNNEL DIODE",
        image: "/demo/Diode Characteristics Apparatus.png",
        items: [
          "Study the current-voltage characteristics of a tunnel diode."
        ]
      }
    ],
    faqs: [
      { question: "What is the purpose of this apparatus?", answer: "It is used to study the forward and reverse bias characteristics of Semi-Conductor (PN Junction) diodes." }
    ]
  },
  "ZENER DIODE": {
    cardTitleSuffix: "",
    heroTitle: "Zener Diode Characteristics Apparatus",
    heroSubtitle: "High precision apparatus designed for studying the forward and reverse bias characteristics of Zener diodes.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "./Zener-Diode.png",
    featuresTitle: "General Features",
    features: [
      "Built in Power Supplies",
      "0-3V for Forward Bias",
      "0-12V for Reverse Bias",
      "Built in Digital meters",
      "Voltmeter - 20V DC",
      "Ammeter - 200mA",
      "Complete instrument with connecting wires"
    ],
    modelsTitle: "Available Models",
    models: [
      {
        category: "ZENER DIODE CHARACTERISTICS APPARATUS",
        image: "./Zener-Diode.png",
        items: [
          "Model Name/Number: 602 ZD",
          "Zener Diode Characteristics"
        ]
      }
    ],
    faqs: [
      { question: "What is the purpose of this apparatus?", answer: "It is used to study the forward and reverse bias characteristics of Zener diodes." },
      { question: "Does the apparatus include built-in power supplies?", answer: "Yes, it includes built-in power supplies with 0-3V for forward bias and 0-12V for reverse bias." },
      { question: "Are digital meters included with the setup?", answer: "Yes, it features built-in digital meters, including a 20V DC Voltmeter and a 200mA Ammeter for precise readings." }
    ]
  },
  "PH METER": {
    cardTitleSuffix: "",
    heroTitle: "pH Meter - Digital",
    heroSubtitle: "Highly accurate digital pH meters featuring standard BNC connectors and options for both manual and automatic temperature compensation.",
    badge: "Other Laboratories",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/PH Meter/ph-meter.png",
    features: [
      "Measurement Modes: pH / mV",
      "Range: 0-14 pH / ± 1999 mV",
      "Resolution: 0.01 pH / 1mV",
      "Accuracy: ± 0.25% + 1 digit",
      "Temperature Compensation: Manual / Automatic Pt 100",
      "Display: 3 ½ Digit LED",
      "pH Sensor: pH Electrode with BNC Connector",
      "Temp. Sensor: Pt 100 (with model PH-A01)"
    ],
    showModels: false,
    modelsTitle: "Available Models",
    models: [
      {
        category: "Model PH-A01",
        image: "/demo/PH Meter/ph-meter.png",
        items: [
          "With Automatic Temperature Compensation"
        ]
      },
      {
        category: "Model PH-M01",
        image: "/demo/PH Meter/ph-meter.png",
        items: [
          "With Manual Temperature Compensation"
        ]
      }
    ],
    faqs: [
      { question: "What is the difference between model PH-A01 and PH-M01?", answer: "Model PH-A01 includes Automatic Temperature Compensation using an included Pt 100 sensor, whereas Model PH-M01 relies on Manual Temperature Compensation." },
      { question: "What is the display and resolution of these meters?", answer: "Both models feature a bright 3 ½ Digit LED display with a high resolution of 0.01 pH or 1mV." }
    ]
  },
  "CONDUCTIVITY": {
    cardTitleSuffix: "",
    heroTitle: "Conductivity Meter - Digital",
    heroSubtitle: "Highly precise digital conductivity meters with multiple ranges and excellent accuracy, suitable for diverse laboratory applications.",
    badge: "Other Laboratories",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/CONDUCTIVITY-METER/CONDUCTIVITY-METER.png",
    featuresTitle: "General Specifications",
    features: [
      "Measurement Modes: Conductivity",
      "Range: 2uS to 19.00 mS in 4 ranges",
      "Accuracy: ± 0.25% + 1 digit",
      "Display: 3 ½ Digit LED",
      "Sensor: Conductivity Cell K=1.0"
    ],
    showModels: false,
    modelsTitle: "Available Models",
    models: [
      {
        category: "CONDUCTIVITY METER",
        image: "/demo/CONDUCTIVITY-METER/CONDUCTIVITY-METER.png",
        items: [
          "Model Name/Number: CN 001",
          "Wide measurement range (2uS to 19.00 mS)",
          "Conductivity Cell K=1.0 included"
        ]
      }
    ],
    faqs: [
      { question: "What is the measurement range of the conductivity meter?", answer: "The model CN 001 covers a wide range from 2uS to 19.00 mS, distributed across 4 selectable ranges." },
      { question: "What type of sensor does this model use?", answer: "It includes a standard Conductivity Cell with a cell constant of K=1.0." }
    ]
  },
  "DIGITAL POTENTIOMETER": {
    cardTitleSuffix: "",
    heroTitle: "Digital Potentiometer",
    heroSubtitle: "Dual-channel digital potentiometer for measuring EMF of solutions and titrations.",
    badge: "Other Laboratories",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/DIGITAL POTENTIOMETER/DIGITAL POTENTIOMETER.png",
    features: [
      "Digital Potentiometer - Dual Channel",
      "For measuring E.m.f. of solutions and titration",
      "Range: 0 to 1.999 V",
      "Resolution: 1% or last digit, whichever is higher",
      "Provision to do two experiments simultaneously",
      "Single display with selector switch",
      "Built-in standard cell of 1.018 V",
    ],
    leftFeaturesCount: 8,
    imageNoteTitle: "ELECTRODES AT ADDITIONAL COST",
    imageNote: "Technical specifications are subject to change without prior notice due to constant upgradation of technology. Accessories shown are not part of standard equipment.",
    showModels: false,
    faqs: []
  },
  "GAUSS METER": {
    cardTitleSuffix: "",
    heroTitle: "Gauss Meter",
    heroSubtitle: "Digital gauss meter for measuring magnetic field strength.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/GAUSS-METER/GAUSS-METER.png",
    features: [
      "Measurement Modes: Gauss",
      "Range: 19999 Gauss",
      "Resolution: 1 Gauss",
      "Accuracy: ± 1.0% + 1 digit",
      "Display: 3 ½ Digit LED",
      "Sensor: InAs Probe (Transverse)"
    ],
    leftFeaturesCount: 6,
    showModels: false,
    faqs: []
  },
  "DC POWER SUPPLIES": {
    cardTitleSuffix: "",
    heroTitle: "DC Power Supplies",
    heroSubtitle: "Reliable regulated DC power supplies for physics, electronics and laboratory experiments.",
    badge: "Laboratory Power Supplies",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/banner/product/image.png",
    featuresTitle: "General Features",
    features: [
      "Stable DC output",
      "Suitable for laboratory and educational experiments",
      "Multiple voltage configurations available",
      "Compact and easy-to-use construction"
    ],
    showKeySpecialization: false,
    modelsTitle: "Available Models",
    models: [
      {
        category: "2-6 VOLT DC POWER SUPPLY",
        image: "/demo/banner/product/image.png",
        items: ["Adjustable DC output from 2 to 6 volts"]
      },
      {
        category: "2-12 VOLT DC POWER SUPPLY",
        image: "/demo/banner/product/image.png",
        items: ["Adjustable DC output from 2 to 12 volts"]
      },
      {
        category: "2-30 VOLT DC POWER SUPPLY",
        image: "/demo/banner/product/image.png",
        items: ["Adjustable DC output from 2 to 30 volts"]
      },
      {
        category: "DOUBLE POWER SUPPLY",
        image: "/demo/banner/product/image.png",
        items: ["Dual-output power supply configuration"]
      },
      {
        category: "DUAL POWER SUPPLY",
        image: "/demo/banner/product/image.png",
        items: ["Independent dual voltage output"]
      },
      {
        category: "LOGIC POWER SUPPLY",
        image: "/demo/banner/product/image.png",
        items: ["DC supply for logic and digital circuits"]
      },
      {
        category: "APPRECIATION APPLIED",
        image: "/demo/banner/product/image.png",
        items: ["Designed for laboratory and application requirements"]
      }
    ],
    faqs: []
  },
  "EQUIPMENT": {
    cardTitleSuffix: "",
    heroTitle: "Equipment",
    heroSubtitle: "Laboratory apparatus for studying magnetic field behavior and magnetic characteristics.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/banner/product/Hall Effect Apparatus.png",
    features: [],
    showKeySpecialization: false,
    modelsTitle: "Available Models",
    modelsSubheading: "Field Along Access",
    models: [
      {
        category: "BH CURVE",
        image: "/demo/banner/product/Hall Effect Apparatus.png",
        items: [
          "Study the relationship between magnetic flux density (B) and magnetic field strength (H)."
        ]
      },
      {
        category: "IH CURVE",
        image: "/demo/IH-curve/IH-curve.png",
        items: [
          "Study the relationship between magnetization intensity (I) and magnetic field strength (H)."
        ]
      }
    ],
    faqs: []
  },
  "Planck Constant": {
    cardTitleSuffix: "",
    heroTitle: "Planck's Constant",
    heroSubtitle: "Apparatus for experimentally determining Planck's constant from electrical measurements.",
    badge: "Physics Apparatus",
    icon: <Activity className="w-6 h-6 text-cyan-400" />,
    image: "/demo/Planck's Constant Apparatus.png",
    featuresTitle: "General Features",
    features: [
      "Built-in Digital meters",
      "Stable Power Requirements (220V +/- 10%, 50Hz)",
      "High accuracy measurements"
    ],
    modelsTitle: "Available Models",
    models: [
      {
        category: "PLANCK'S CONSTANT (PHOTO ELECTRIC EFFECT)",
        image: "/demo/PLANCKS CONSTANT APPARATUS.png",
        items: [
          "Model PL01",
          "Photo Sensitive Device: Vacuum photo tube",
          "Light source: Halogen tungsten lamp 12V/35W",
          "Colour Filters: 635nm, 570nm, 540nm, 500nm & 460nm",
          "Accelerating Voltage: Regulated Voltage Power Supply",
          "Optical Bench: 400 mm scale length, movable light source",
          "Output: (+/-)5V continuously variable through multi-turn pot",
          "Displays: Dual 3 1/2 digit 7-segment LED"
        ]
      },
      {
        category: "PLANCK'S CONSTANT - MODEL PL03",
        image: "/demo/Planck's Constant Apparatus.png",
        items: [
          "Model PL03",
          "Voltage Source: 0-5V continuously variable. Resolution 0.01V",
          "LEDs Included: Red, Green, Blue, Yellow & Violet",
          "Display: 3 1/2 digit 7-segment LED Voltmeter and Ammeter"
        ]
      }
    ],
    faqs: [
      { question: "What method is used to determine Planck's Constant?", answer: "This model (PL03) uses the turn-on voltage of various colored LEDs to calculate Planck's constant." },
      { question: "Which colors of LEDs are included in the apparatus?", answer: "The setup includes Red, Green, Blue, Yellow, and Violet LEDs for conducting the experiment." },
      { question: "Does the device require an external power supply?", answer: "No, it features a built-in continuously variable voltage source (0-5V) and operates on standard 220V AC power." }
    ]
  }
};

productData["Ultrasonic Interferometer"] = productData["digital Ultrasonic Interferometer"];
productData["MAGNETIC EQUIPMENT"] = productData["EQUIPMENT"];
productData["MAGNETIC ENVIRONMENT"] = productData["EQUIPMENT"];
productData["DIODE ZENER"] = productData["DIODE ZENOTE"];
productData["DIODE CHARACTERISTICS"] = productData["DIODE ZENOTE"];

/**
 * Splits a spec line into { label, value } so it can be shown as a datasheet row.
 *  "TK 145A - in steps of 0.1 MEG"  -> label "TK 145A", value "in steps of 0.1 MEG"
 *  "Model Name/Number: 39EM"        -> label "Model Name/Number", value "39EM"
 *  "Highly reliable"                -> no label, plain row
 */
const parseSpec = (text) => {
  const dash = text.match(/^(.+?)\s+-\s+(.+)$/);
  if (dash) return { label: dash[1], value: dash[2] };

  const colon = text.indexOf(':');
  if (colon > 0 && colon < 32) {
    return { label: text.slice(0, colon), value: text.slice(colon + 1).trim() };
  }
  return { label: null, value: text };
};

const VISIBLE_ROWS = 4;

const ProductCard = ({ group, data, title, isExpanded, onToggleExpand }) => {

  const cardTitle = `${group.category} ${
    data.cardTitleSuffix !== undefined ? data.cardTitleSuffix : title
  }`.trim();

  const imgSrc =
    group.image ||
    'https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=600&auto=format&fit=crop';
  const fitModelImage = data.modelImageFit === "contain";

  const rows = group.items.map(parseSpec);
  const shownRows = isExpanded ? rows : rows.slice(0, VISIBLE_ROWS);
  const hiddenCount = rows.length - VISIBLE_ROWS;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-lg bg-white shadow-[0_4px_20px_rgba(16,35,63,0.08)] transition-shadow duration-300 hover:shadow-[0_10px_30px_rgba(16,35,63,0.16)]">
      {/* Image plate */}
      <div className={`relative flex-shrink-0 overflow-hidden bg-[#f8f9fb] ${fitModelImage ? 'w-full' : 'h-[190px] sm:h-[210px]'}`}>
        <img
          src={imgSrc}
          alt={cardTitle}
          loading="lazy"
          className={fitModelImage
            ? "block h-auto w-full object-contain"
            : "h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.08]"}
        />
      </div>

      {/* Body */}
      <div className="flex flex-grow flex-col p-4">
        <h3 className="text-[16px] sm:text-[17px] font-bold leading-snug text-[#10233F]">
          {cardTitle}
        </h3>
        <div className="mt-1.5 mb-3 h-[3px] w-8 rounded-full bg-[#1FA7A0] transition-all duration-300 group-hover:w-16" />

        {/* Datasheet rows: separated by alternating tint instead of lines */}
        <dl className="flex-grow">
          {shownRows.map((row, i) => (
            <div
              key={i}
              className={`flex items-baseline gap-3 rounded px-2 py-1.5 ${
                i % 2 === 0 ? 'bg-slate-50' : 'bg-white'
              }`}
            >
              {row.label ? (
                <>
                  <dt className="max-w-[45%] flex-shrink-0 text-[13px] font-bold text-black">
                    {row.label}
                  </dt>
                  <dd className="text-[13px] leading-snug text-black">{row.value}</dd>
                </>
              ) : (
                <dd className="flex items-start gap-2 text-[13px] leading-snug text-black">
                  <span
                    aria-hidden="true"
                    className="mt-[6px] h-[5px] w-[5px] flex-shrink-0 rotate-45 bg-[#1FA7A0]"
                  />
                  {row.value}
                </dd>
              )}
            </div>
          ))}
        </dl>

        {hiddenCount > 0 && (
          <button
            type="button"
            onClick={onToggleExpand}
            aria-expanded={isExpanded}
            className="mt-2 ml-2 inline-flex items-center gap-1 self-start rounded text-[13px] font-semibold text-[#2563EB] hover:text-[#10233F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            {isExpanded ? 'Show fewer' : `Show ${hiddenCount} more`}
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                isExpanded ? 'rotate-180' : ''
              }`}
            />
          </button>
        )}

        {group.detailTitle && (
          <Link
            to={`/products?title=${encodeURIComponent(group.detailTitle)}`}
            className="mt-3 inline-flex h-9 items-center justify-center rounded-md border border-[#10233F] px-4 text-[14px] font-semibold text-[#10233F] transition-colors duration-300 hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            View more
          </Link>
        )}

        {/* Action */}
        <Link
          to="/contact"
          className="mt-4 inline-flex h-9 items-center justify-center gap-2 rounded-md bg-[#10233F] text-[14px] font-semibold text-white transition-colors duration-300 hover:bg-[#1FA7A0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
        >
          <Lock className="h-3.5 w-3.5" />
          Request a quote
        </Link>
      </div>
    </article>
  );
};

export default function DecadeBoxesTemplate({ title }) {
  const [openFaq, setOpenFaq] = useState(null);
  const [isPageLoading, setIsPageLoading] = useState(true);
  const [expandedRows, setExpandedRows] = useState(() =>
    title?.toUpperCase().includes("TRANSISTOR CHARACTERISTICS") ? { 0: true } : {}
  );
  const [cols, setCols] = useState(3);

  const toggleRow = (rowIndex) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowIndex]: !prev[rowIndex]
    }));
  };

  // Scroll to top when the component mounts
  useEffect(() => {
    setExpandedRows(
      title?.toUpperCase().includes("TRANSISTOR CHARACTERISTICS") ? { 0: true } : {}
    );

    const handleResize = () => {
      if (window.innerWidth >= 1024) setCols(3);
      else if (window.innerWidth >= 768) setCols(2);
      else setCols(1);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    setIsPageLoading(true);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth'
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('opacity-100', 'translate-y-0');
            entry.target.classList.remove('opacity-0', 'translate-y-8', 'translate-y-4');
          }
        });
      },
      { threshold: 0.1 }
    );

    const timer = setTimeout(() => {
      setIsPageLoading(false);
      document.querySelectorAll('.reveal-on-scroll').forEach((el) => {
        observer.observe(el);
      });
    }, 150);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timer);
      observer.disconnect();
    };
  }, [title]);

  const matchingKey = Object.keys(productData).find(k => {
    const kUpper = k.toUpperCase();
    const tUpper = title?.toUpperCase() || "";
    return tUpper.includes(kUpper) || kUpper.includes(tUpper);
  });
  const data = matchingKey ? productData[matchingKey] : null;
  if (!data) {
    return (
      <div className="min-h-[75vh] flex flex-col items-center justify-center px-4 pt-36 bg-slate-50">
        <h1 className="text-3xl font-bold text-slate-800">Product Not Found</h1>
        <Link to="/" className="mt-4 text-cyan-600 hover:underline">Return Home</Link>
      </div>
    );
  }

  return (
    <div className={`bg-white min-h-screen transition-opacity duration-700 ease-in-out ${isPageLoading ? 'opacity-0' : 'opacity-100'}`}>
      <section className="font-sans">

        {/* HERO BANNER */}
        <div className="w-full relative h-[220px] sm:h-[260px] md:h-[300px] flex flex-col items-center justify-center overflow-hidden mt-20">
          {/* Background Image */}
          <div className="absolute inset-0 z-0 bg-[#F2F8FD]">
             <img src={`${import.meta.env.BASE_URL}hero.png`} alt="Hero Background" className="w-full h-full object-cover" />
          </div>

          {/* Content with Fade-in Animation */}
          <div className={`relative z-10 px-6 max-w-5xl mx-auto text-center flex flex-col items-center transform transition-all duration-1000 ease-out delay-150 ${isPageLoading ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}`}>

             <h1 className="text-[28px] sm:text-[38px] md:text-[46px] lg:text-[52px] font-extrabold text-[#10233F] mb-3 sm:mb-5 leading-tight tracking-tight drop-shadow-sm">
                {data.heroTitle}
             </h1>
          </div>
        </div>

        {data.showKeySpecialization !== false && (
        <div className="max-w-[1240px] w-full mx-auto px-6 sm:px-8 mt-16 lg:mt-24 pb-4 lg:pb-6">
          {/* TWO COLUMN BALANCED LAYOUT */}
          {data.keyCardLayout ? (
            <div className="w-full">
              <div className="mb-8 lg:mb-10 text-center">
                <h2 className="text-[32px] sm:text-[36px] lg:text-[40px] font-bold text-[#10233F] mb-4">
                  Key Specialization
                </h2>
                <div className="w-[60px] h-[4px] bg-[#1FA7A0] mx-auto"></div>
              </div>

              <div className="mx-auto flex w-full max-w-[760px] flex-col items-center text-center">
                <img
                  src={data.image}
                  alt={data.heroTitle}
                  className="h-auto max-h-[260px] w-full max-w-[500px] object-contain rounded-[24px] bg-white"
                />

                {data.featuresTitle && (
                  <h3 className="mt-6 mb-5 text-[24px] sm:text-[28px] font-bold text-[#10233F]">
                    {data.featuresTitle}
                  </h3>
                )}

                <ul className="grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-2">
                  {data.features.map((feature, idx) => (
                    <li
                      key={`card-feature-${idx}`}
                      className="relative flex items-start gap-3 rounded-lg bg-[#F8FAFC] px-4 py-3 text-[15px] leading-relaxed font-medium text-black"
                    >
                      <CheckCircle2 className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#1FA7A0]" strokeWidth={2.5} />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (() => {
            const total = data.features.length;
            // The image is now medium sized, approximately equivalent to 2 bullet points in height.
            // We calculate how many points go on the left to perfectly balance the bottom of both columns dynamically.
            const leftCount = Math.min(
              total,
              data.leftFeaturesCount !== undefined ? data.leftFeaturesCount : Math.ceil((total + 4) / 2)
            );
            const leftFeatures = data.features.slice(0, leftCount);
            const rightFeatures = data.features.slice(leftCount);

            return (
              <div className="flex flex-col md:flex-row gap-0 md:gap-8 lg:gap-12 w-full md:items-start">

                {/* LEFT COLUMN: Features */}
                <div className="w-full md:w-1/2">
                  <div className="mb-8 lg:mb-10">
                    <h2 className="text-[32px] sm:text-[36px] lg:text-[40px] font-bold text-[#10233F] mb-4">
                      Key Specialization
                    </h2>
                    <div className="w-[60px] h-[4px] bg-[#1FA7A0]"></div>
                  </div>

                  {data.featureSections && (
                    <div className="mb-8 max-w-3xl space-y-5 text-black">
                      {data.featureSections.map((section) => (
                        <div key={section.title}>
                          <h3 className="mb-2 text-lg font-semibold text-[#10233F]">
                            {section.title}
                          </h3>
                          <ul className="space-y-2">
                            {section.items.map((item) => (
                              <li key={`${section.title}-${item.label}`} className="text-sm leading-relaxed sm:text-base">
                                <span>{item.label}</span>{' '}
                                <strong>{item.name}</strong>
                                {item.description && `: ${item.description}`}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                      {data.featureSectionNote && (
                        <p className="text-sm leading-relaxed sm:text-base">
                          {data.featureSectionNote}
                        </p>
                      )}
                    </div>
                  )}

                  <ul className="block w-full list-none p-0 m-0">
                    {leftFeatures.map((feature, idx) => (
                      <li key={`left-${idx}`} className="relative block pl-10 mb-6 text-black text-[16px] xl:text-[17px] leading-[1.7] font-medium">
                        <div className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-[#DDEDE8] flex items-center justify-center">
                          <CheckCircle2 className="w-4 h-4 text-[#1FA7A0]" strokeWidth={2.5} />
                        </div>
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {data.featureTable && (
                    <div className="mt-8 max-w-xl overflow-hidden rounded-lg border border-slate-200">
                      {data.featureTableTitle && (
                        <h3 className="px-4 py-3 text-lg font-semibold text-[#10233F]">
                          {data.featureTableTitle}
                        </h3>
                      )}
                      <table className="w-full border-collapse text-left text-sm sm:text-base">
                        {data.showFeatureTableHeaders !== false && (
                          <thead className="bg-slate-50 text-[#10233F]">
                            <tr>
                              <th scope="col" className="px-4 py-3 font-bold">MODEL</th>
                              <th scope="col" className="px-4 py-3 font-bold">VALUE</th>
                            </tr>
                          </thead>
                        )}
                        <tbody>
                          {data.featureTable.map((row) => (
                            <tr key={row.model} className="border-t border-slate-200">
                              <th scope="row" className="px-4 py-2.5 font-semibold text-black">{row.model}</th>
                              <td className="px-4 py-2.5 text-black">{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                      {data.featureTableNote && (
                        <p className="border-t border-slate-200 px-4 py-3 text-sm text-black">
                          {data.featureTableNote}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* RIGHT COLUMN: Image (Desktop/Tablet) + Remaining Features */}
                <div className={`w-full md:w-1/2 flex flex-col justify-start ${data.stickyImage ? 'md:sticky md:top-24 self-start' : 'md:justify-end'}`}>

                  <div className="flex order-2 md:order-1 mb-2 md:mb-10 w-full flex-col items-center md:items-start">
                     <img src={data.image} alt={data.heroTitle} className="w-full md:w-[95%] lg:w-[90%] xl:w-[85%] max-w-[550px] h-auto object-contain rounded-[24px] shadow-lg border border-gray-100 bg-white" />
                     {data.imageNote && (
                       <div className="mt-4 w-full max-w-[550px]">
                         {data.imageNoteTitle && (
                           <h3 className="mb-2 text-sm font-bold uppercase text-[#10233F]">
                             {data.imageNoteTitle}
                           </h3>
                         )}
                         <p className="text-base leading-relaxed text-black">
                           {data.imageNote}
                         </p>
                       </div>
                     )}
                  </div>

                  {rightFeatures.length > 0 && (
                    <div className="w-full order-1 md:order-2 mb-6 md:mb-0">
                      <ul className="block w-full list-none p-0 m-0">
                        {rightFeatures.map((feature, idx) => (
                          <li key={`right-${idx}`} className="relative block pl-10 mb-6 text-black text-[16px] xl:text-[17px] leading-[1.7] font-medium">
                            <div className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-[#DDEDE8] flex items-center justify-center">
                              <CheckCircle2 className="w-4 h-4 text-[#1FA7A0]" strokeWidth={2.5} />
                            </div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
        )}

      </section>

      {data.showModels !== false && data.models && data.models.length > 0 && (
      <>
      {/* 3. NEXT PAGE DETAILS (MODELS & RANGES) */}
      <section className="pt-10 pb-16 lg:pt-12 lg:pb-20 bg-[#FAFAF8] relative overflow-hidden">

        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-8 lg:mb-10">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[36px] font-bold text-[#10233F] mb-4 tracking-tight">
              {data.modelsTitle || "Available in Following Models"}
            </h2>
            <div className="w-full max-w-[200px] h-[1px] bg-gray-200 mx-auto relative flex justify-center mb-4">
               <div className="w-[40px] h-[3px] bg-[#2563EB] absolute -top-[1px] rounded-full"></div>
            </div>
            {data.modelsSubheading ? (
              <h3 className="text-lg font-semibold text-[#10233F]">
                {data.modelsSubheading}
              </h3>
            ) : (
              <p className="text-black font-medium text-[15px] lg:text-[16px] max-w-2xl mx-auto">
                Explore our wide range of available models tailored for different precision requirements.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch mx-auto">
            {data.models.map((group, gIdx) => {
              const rowIndex = Math.floor(gIdx / cols);
              return (
                <ProductCard 
                  key={gIdx} 
                  group={group} 
                  data={data} 
                  title={title} 
                  isExpanded={!!expandedRows[rowIndex]} 
                  onToggleExpand={() => toggleRow(rowIndex)} 
                />
              );
            })}
          </div>
        </div>
      </section>
      </>
      )}

      {/* FINAL CTA */}
      <section className="py-10 md:py-12 bg-[#F4F7FD]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#071A5C] rounded-2xl md:rounded-[2rem] p-8 sm:p-10 md:p-16 relative overflow-hidden shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-10">
            {/* Decorative abstract elements */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#2563EB]/20 rounded-full blur-[60px] -translate-y-1/2 translate-x-1/3"></div>
            <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-400/10 rounded-full blur-[50px] translate-y-1/3 -translate-x-1/4"></div>

            <div className="relative z-10 w-full lg:w-2/3 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-6 leading-tight">
                Ready to Equip Your Lab?
              </h2>
              <p className="text-white text-base sm:text-lg md:text-xl max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Connect with our team to discuss your customized requirements and discover how our instruments can elevate your research.
              </p>
            </div>

            <div className="relative z-10 w-full lg:w-1/3 flex justify-center lg:justify-end">
              <Link
                to="/contact"
                className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 sm:py-5 bg-white text-[#071A5C] font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-1 text-base sm:text-lg whitespace-nowrap"
              >
                Go to Enquiry Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <ProductBenefitsSection />
    </div>
  );
}