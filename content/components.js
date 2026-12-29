/* Infinix content: components. Edit in /admin/ or by hand. Keep the first and last characters of the data valid JSON. */
(self.INFINIX = self.INFINIX || {}).components =
[
  {
    "slug": "atmega328p-pu",
    "name": "ATmega328P-PU",
    "category": "Microcontrollers",
    "description": "The 8-bit chip behind the classic Arduino Uno, in a breadboard-friendly DIP package.",
    "specs": [
      {
        "label": "Core",
        "value": "8-bit AVR"
      },
      {
        "label": "Clock",
        "value": "up to 20 MHz"
      },
      {
        "label": "Flash",
        "value": "32 KB"
      },
      {
        "label": "SRAM",
        "value": "2 KB"
      },
      {
        "label": "Supply",
        "value": "1.8 – 5.5 V"
      }
    ],
    "art": "dip",
    "tags": "avr arduino",
    "image": "",
    "visible": true
  },
  {
    "slug": "stm32f103c8t6",
    "name": "STM32F103C8T6",
    "category": "Microcontrollers",
    "description": "A capable 32-bit controller with plenty of timers for motor control and sensing.",
    "specs": [
      {
        "label": "Core",
        "value": "Arm Cortex-M3"
      },
      {
        "label": "Clock",
        "value": "72 MHz"
      },
      {
        "label": "Flash",
        "value": "64 KB"
      },
      {
        "label": "SRAM",
        "value": "20 KB"
      },
      {
        "label": "Supply",
        "value": "2.0 – 3.6 V"
      }
    ],
    "art": "qfp",
    "tags": "stm32 arm blue pill",
    "image": "",
    "visible": true
  },
  {
    "slug": "esp32-wroom-32e",
    "name": "ESP32-WROOM-32E",
    "category": "Microcontrollers",
    "description": "Dual-core module with Wi-Fi and Bluetooth, ready to solder onto your own board.",
    "specs": [
      {
        "label": "Core",
        "value": "dual-core Xtensa LX6"
      },
      {
        "label": "Clock",
        "value": "up to 240 MHz"
      },
      {
        "label": "Wireless",
        "value": "2.4 GHz Wi-Fi, Bluetooth 4.2"
      },
      {
        "label": "SRAM",
        "value": "520 KB"
      },
      {
        "label": "Supply",
        "value": "3.0 – 3.6 V"
      }
    ],
    "art": "rf",
    "tags": "esp32 wifi",
    "image": "",
    "visible": true
  },
  {
    "slug": "esp32-devkit",
    "name": "ESP32 DevKit",
    "category": "Development Boards",
    "description": "The quickest way to start an IoT prototype: ESP32 module, USB and every useful pin broken out.",
    "specs": [
      {
        "label": "Module",
        "value": "ESP32-WROOM-32"
      },
      {
        "label": "Wireless",
        "value": "Wi-Fi and Bluetooth"
      },
      {
        "label": "USB",
        "value": "serial and power"
      },
      {
        "label": "Logic level",
        "value": "3.3 V"
      }
    ],
    "art": "board-black",
    "tags": "esp32 iot",
    "image": "",
    "visible": true
  },
  {
    "slug": "arduino-uno-r3",
    "name": "Arduino Uno R3",
    "category": "Development Boards",
    "description": "The friendly starting point for students and quick experiments.",
    "specs": [
      {
        "label": "Controller",
        "value": "ATmega328P"
      },
      {
        "label": "Clock",
        "value": "16 MHz"
      },
      {
        "label": "Digital I/O",
        "value": "14 (6 PWM)"
      },
      {
        "label": "Analog inputs",
        "value": "6"
      },
      {
        "label": "Logic level",
        "value": "5 V"
      }
    ],
    "art": "uno",
    "tags": "avr",
    "image": "",
    "visible": true
  },
  {
    "slug": "raspberry-pi-pico",
    "name": "Raspberry Pi Pico",
    "category": "Development Boards",
    "description": "Low-cost dual-core board with programmable I/O for unusual protocols.",
    "specs": [
      {
        "label": "Controller",
        "value": "RP2040"
      },
      {
        "label": "Core",
        "value": "dual Cortex-M0+"
      },
      {
        "label": "Clock",
        "value": "up to 133 MHz"
      },
      {
        "label": "Flash",
        "value": "2 MB"
      },
      {
        "label": "GPIO",
        "value": "26"
      }
    ],
    "art": "board-green",
    "tags": "rp2040",
    "image": "",
    "visible": true
  },
  {
    "slug": "raspberry-pi-5",
    "name": "Raspberry Pi 5",
    "category": "Development Boards",
    "description": "A full Linux computer for robots that need vision, networking or a screen.",
    "specs": [
      {
        "label": "CPU",
        "value": "quad-core Cortex-A76, 2.4 GHz"
      },
      {
        "label": "USB",
        "value": "2 × USB 3.0, 2 × USB 2.0"
      },
      {
        "label": "Display",
        "value": "2 × micro HDMI"
      },
      {
        "label": "Power",
        "value": "USB-C, 5 V 5 A recommended"
      }
    ],
    "art": "pi",
    "tags": "linux vision",
    "image": "",
    "visible": true
  },
  {
    "slug": "hc-sr04-ultrasonic-sensor",
    "name": "HC-SR04 Ultrasonic Sensor",
    "category": "Sensors",
    "description": "Measures distance with sound. Simple, cheap and good for obstacle detection.",
    "specs": [
      {
        "label": "Range",
        "value": "2 – 400 cm"
      },
      {
        "label": "Frequency",
        "value": "40 kHz"
      },
      {
        "label": "Supply",
        "value": "5 V"
      },
      {
        "label": "Interface",
        "value": "trigger and echo pins"
      }
    ],
    "art": "sonar",
    "tags": "distance",
    "image": "",
    "visible": true
  },
  {
    "slug": "mpu-6050-imu",
    "name": "MPU-6050 IMU",
    "category": "Sensors",
    "description": "Six-axis motion sensing for balancing, tilt and orientation.",
    "specs": [
      {
        "label": "Axes",
        "value": "3-axis gyro, 3-axis accelerometer"
      },
      {
        "label": "Interface",
        "value": "I²C"
      },
      {
        "label": "Gyro range",
        "value": "±250 – ±2000 °/s"
      },
      {
        "label": "Accelerometer range",
        "value": "±2 – ±16 g"
      }
    ],
    "art": "sensor",
    "tags": "gyro accelerometer",
    "image": "",
    "visible": true
  },
  {
    "slug": "vl53l0x-distance-sensor",
    "name": "VL53L0X Distance Sensor",
    "category": "Sensors",
    "description": "Laser time-of-flight ranging in a package smaller than a fingernail.",
    "specs": [
      {
        "label": "Range",
        "value": "up to 2 m"
      },
      {
        "label": "Method",
        "value": "time of flight"
      },
      {
        "label": "Interface",
        "value": "I²C"
      },
      {
        "label": "Laser",
        "value": "940 nm, Class 1"
      }
    ],
    "art": "sensor",
    "tags": "tof lidar",
    "image": "",
    "visible": true
  },
  {
    "slug": "dht22-temperature-humidity",
    "name": "DHT22 Temperature & Humidity",
    "category": "Sensors",
    "description": "A single sensor for room climate logging and greenhouse projects.",
    "specs": [
      {
        "label": "Temperature",
        "value": "−40 to 80 °C, ±0.5 °C"
      },
      {
        "label": "Humidity",
        "value": "0 – 100 % RH"
      },
      {
        "label": "Interface",
        "value": "single wire"
      },
      {
        "label": "Supply",
        "value": "3.3 – 6 V"
      }
    ],
    "art": "dht",
    "tags": "climate",
    "image": "",
    "visible": true
  },
  {
    "slug": "nema-17-stepper-motor",
    "name": "NEMA 17 Stepper Motor",
    "category": "Motors & Drivers",
    "description": "The standard stepper for 3D printers, sliders and small CNC axes.",
    "specs": [
      {
        "label": "Step angle",
        "value": "1.8°"
      },
      {
        "label": "Frame",
        "value": "42 × 42 mm"
      },
      {
        "label": "Shaft",
        "value": "5 mm"
      },
      {
        "label": "Wiring",
        "value": "4-wire bipolar"
      }
    ],
    "art": "stepper",
    "tags": "motion",
    "image": "",
    "visible": true
  },
  {
    "slug": "sg90-micro-servo",
    "name": "SG90 Micro Servo",
    "category": "Motors & Drivers",
    "description": "Light positional servo for grippers, flaps and small robot joints.",
    "specs": [
      {
        "label": "Rotation",
        "value": "about 180°"
      },
      {
        "label": "Weight",
        "value": "9 g"
      },
      {
        "label": "Supply",
        "value": "4.8 – 6 V"
      },
      {
        "label": "Control",
        "value": "50 Hz PWM"
      }
    ],
    "art": "servo",
    "tags": "rc",
    "image": "",
    "visible": true
  },
  {
    "slug": "mg996r-metal-gear-servo",
    "name": "MG996R Metal Gear Servo",
    "category": "Motors & Drivers",
    "description": "Metal gears and more torque for arms and steering.",
    "specs": [
      {
        "label": "Gears",
        "value": "metal"
      },
      {
        "label": "Weight",
        "value": "55 g"
      },
      {
        "label": "Supply",
        "value": "4.8 – 7.2 V"
      },
      {
        "label": "Control",
        "value": "PWM"
      }
    ],
    "art": "servo",
    "tags": "torque",
    "image": "",
    "visible": true
  },
  {
    "slug": "l298n-motor-driver",
    "name": "L298N Motor Driver",
    "category": "Motors & Drivers",
    "description": "Drives two DC motors or one stepper from a microcontroller.",
    "specs": [
      {
        "label": "Channels",
        "value": "2 full bridges"
      },
      {
        "label": "Current",
        "value": "up to 2 A per channel"
      },
      {
        "label": "Motor supply",
        "value": "5 – 35 V"
      },
      {
        "label": "Logic",
        "value": "5 V"
      }
    ],
    "art": "driver",
    "tags": "h-bridge",
    "image": "",
    "visible": true
  },
  {
    "slug": "a4988-stepper-driver",
    "name": "A4988 Stepper Driver",
    "category": "Motors & Drivers",
    "description": "Compact stepper driver with adjustable current limit.",
    "specs": [
      {
        "label": "Microstepping",
        "value": "to 1/16 step"
      },
      {
        "label": "Motor supply",
        "value": "8 – 35 V"
      },
      {
        "label": "Control",
        "value": "step and direction"
      }
    ],
    "art": "sensor",
    "tags": "stepper",
    "image": "",
    "visible": true
  },
  {
    "slug": "hc-05-bluetooth-module",
    "name": "HC-05 Bluetooth Module",
    "category": "Communication Modules",
    "description": "Adds a wireless serial link between a board and a phone or PC.",
    "specs": [
      {
        "label": "Standard",
        "value": "Bluetooth 2.0 + EDR"
      },
      {
        "label": "Interface",
        "value": "UART"
      },
      {
        "label": "Role",
        "value": "master or slave"
      }
    ],
    "art": "rf-board",
    "tags": "serial",
    "image": "",
    "visible": true
  },
  {
    "slug": "nrf24l01-transceiver",
    "name": "nRF24L01+ Transceiver",
    "category": "Communication Modules",
    "description": "Low-power 2.4 GHz radio for sensor nodes and remote controls.",
    "specs": [
      {
        "label": "Band",
        "value": "2.4 GHz"
      },
      {
        "label": "Data rate",
        "value": "up to 2 Mbps"
      },
      {
        "label": "Interface",
        "value": "SPI"
      },
      {
        "label": "Supply",
        "value": "1.9 – 3.6 V"
      }
    ],
    "art": "rf-board",
    "tags": "radio",
    "image": "",
    "visible": true
  },
  {
    "slug": "sx1278-lora-module",
    "name": "SX1278 LoRa Module",
    "category": "Communication Modules",
    "description": "Long-range, low-data radio for farms, tanks and remote meters.",
    "specs": [
      {
        "label": "Modulation",
        "value": "LoRa, FSK"
      },
      {
        "label": "Band",
        "value": "433 MHz class"
      },
      {
        "label": "Interface",
        "value": "SPI"
      },
      {
        "label": "Supply",
        "value": "3.3 V"
      }
    ],
    "art": "rf-board",
    "tags": "long range",
    "image": "",
    "visible": true
  },
  {
    "slug": "lm2596-buck-converter",
    "name": "LM2596 Buck Converter",
    "category": "Power Management",
    "description": "Adjustable step-down converter that turns a battery into a steady rail.",
    "specs": [
      {
        "label": "Input",
        "value": "4.5 – 40 V"
      },
      {
        "label": "Output",
        "value": "adjustable"
      },
      {
        "label": "Current",
        "value": "up to 3 A peak"
      },
      {
        "label": "Type",
        "value": "switching"
      }
    ],
    "art": "power",
    "tags": "step down",
    "image": "",
    "visible": true
  },
  {
    "slug": "tp4056-li-ion-charger",
    "name": "TP4056 Li-ion Charger",
    "category": "Power Management",
    "description": "USB charger for a single lithium cell, available with cell protection.",
    "specs": [
      {
        "label": "Cells",
        "value": "1 × Li-ion"
      },
      {
        "label": "Charge current",
        "value": "up to 1 A"
      },
      {
        "label": "Charge voltage",
        "value": "4.2 V"
      }
    ],
    "art": "charger",
    "tags": "battery",
    "image": "",
    "visible": true
  },
  {
    "slug": "bms-3s-protection-board",
    "name": "BMS 3S Protection Board",
    "category": "Power Management",
    "description": "Protects a three-cell lithium pack from overcharge, deep discharge and short circuits.",
    "specs": [
      {
        "label": "Cells",
        "value": "3 in series"
      },
      {
        "label": "Full charge",
        "value": "12.6 V"
      },
      {
        "label": "Protection",
        "value": "over-charge, over-discharge, short"
      }
    ],
    "art": "power",
    "tags": "battery",
    "image": "",
    "visible": true
  },
  {
    "slug": "smd-resistor-capacitor-kit",
    "name": "SMD Resistor & Capacitor Kit",
    "category": "PCB Components",
    "description": "A sorted book of common values for prototyping surface-mount boards.",
    "specs": [
      {
        "label": "Sizes",
        "value": "0603 and 0805"
      },
      {
        "label": "Resistors",
        "value": "1 % tolerance"
      },
      {
        "label": "Capacitors",
        "value": "ceramic"
      }
    ],
    "art": "passives",
    "tags": "smd",
    "image": "",
    "visible": true
  },
  {
    "slug": "custom-pcb-fabrication",
    "name": "Custom PCB Fabrication",
    "category": "PCB Components",
    "description": "Your layout made into real boards, with or without assembly.",
    "specs": [
      {
        "label": "Layers",
        "value": "2, 4 or more on request"
      },
      {
        "label": "Finish",
        "value": "HASL or ENIG"
      },
      {
        "label": "Assembly",
        "value": "on request"
      }
    ],
    "art": "pcb",
    "tags": "board",
    "image": "",
    "visible": true
  },
  {
    "slug": "jst-xh-connector-set",
    "name": "JST-XH Connector Set",
    "category": "Connectors & Cables",
    "description": "Keyed 2.5 mm connectors for batteries, sensors and motors.",
    "specs": [
      {
        "label": "Pitch",
        "value": "2.5 mm"
      },
      {
        "label": "Ways",
        "value": "2 to 6"
      },
      {
        "label": "Includes",
        "value": "housings, headers and crimps"
      }
    ],
    "art": "connector",
    "tags": "wire",
    "image": "",
    "visible": true
  },
  {
    "slug": "silicone-hook-up-wire",
    "name": "Silicone Hook-up Wire",
    "category": "Connectors & Cables",
    "description": "Flexible wire that survives moving joints and hot irons.",
    "specs": [
      {
        "label": "Gauge",
        "value": "18 – 28 AWG"
      },
      {
        "label": "Insulation",
        "value": "silicone"
      },
      {
        "label": "Colours",
        "value": "assorted"
      }
    ],
    "art": "wire",
    "tags": "cable",
    "image": "",
    "visible": true
  },
  {
    "slug": "mecanum-wheel-set",
    "name": "Mecanum Wheel Set",
    "category": "Robotics Components",
    "description": "Four wheels that let a robot slide sideways and turn on the spot.",
    "specs": [
      {
        "label": "Set",
        "value": "2 left, 2 right"
      },
      {
        "label": "Movement",
        "value": "omnidirectional"
      },
      {
        "label": "Sizes",
        "value": "on request"
      }
    ],
    "art": "wheel",
    "tags": "amr",
    "image": "",
    "visible": true
  },
  {
    "slug": "2d-lidar-scanner",
    "name": "2D LiDAR Scanner",
    "category": "Robotics Components",
    "description": "Spinning laser scanner for mapping rooms and avoiding obstacles.",
    "specs": [
      {
        "label": "Scan",
        "value": "360°"
      },
      {
        "label": "Use",
        "value": "SLAM and navigation"
      },
      {
        "label": "Software",
        "value": "ROS / ROS 2 drivers for common models"
      }
    ],
    "art": "lidar",
    "tags": "slam ros",
    "image": "",
    "visible": true
  },
  {
    "slug": "esp8266-nodemcu",
    "name": "ESP8266 NodeMCU",
    "category": "IoT Modules",
    "description": "A low-cost Wi-Fi board for simple connected switches and sensors.",
    "specs": [
      {
        "label": "Controller",
        "value": "ESP8266"
      },
      {
        "label": "Wireless",
        "value": "2.4 GHz Wi-Fi"
      },
      {
        "label": "Logic level",
        "value": "3.3 V"
      }
    ],
    "art": "board-black",
    "tags": "wifi",
    "image": "",
    "visible": true
  },
  {
    "slug": "sim800l-gsm-module",
    "name": "SIM800L GSM Module",
    "category": "IoT Modules",
    "description": "Sends SMS and data over 2G networks where Wi-Fi is not available.",
    "specs": [
      {
        "label": "Bands",
        "value": "quad-band GSM/GPRS"
      },
      {
        "label": "Interface",
        "value": "UART"
      },
      {
        "label": "Supply",
        "value": "3.4 – 4.4 V"
      }
    ],
    "art": "rf-board",
    "tags": "gsm",
    "image": "",
    "visible": true
  },
  {
    "slug": "0-96-inch-oled-display",
    "name": "0.96-inch OLED Display",
    "category": "Displays",
    "description": "Crisp little screen for menus, readings and status icons.",
    "specs": [
      {
        "label": "Resolution",
        "value": "128 × 64"
      },
      {
        "label": "Driver",
        "value": "SSD1306"
      },
      {
        "label": "Interface",
        "value": "I²C or SPI"
      }
    ],
    "art": "oled",
    "tags": "screen",
    "image": "",
    "visible": true
  },
  {
    "slug": "3-5-inch-tft-touch-display",
    "name": "3.5-inch TFT Touch Display",
    "category": "Displays",
    "description": "Colour touch screen for handheld instruments and control panels.",
    "specs": [
      {
        "label": "Resolution",
        "value": "480 × 320"
      },
      {
        "label": "Colour",
        "value": "16-bit"
      },
      {
        "label": "Interface",
        "value": "SPI or parallel"
      }
    ],
    "art": "tft",
    "tags": "screen hmi",
    "image": "",
    "visible": true
  },
  {
    "slug": "breadboard-jumper-kit",
    "name": "Breadboard & Jumper Kit",
    "category": "Accessories",
    "description": "Solderless board with jumpers for trying a circuit before you commit.",
    "specs": [
      {
        "label": "Tie points",
        "value": "830"
      },
      {
        "label": "Jumpers",
        "value": "male and female"
      }
    ],
    "art": "breadboard",
    "tags": "prototype",
    "image": "",
    "visible": true
  },
  {
    "slug": "heat-shrink-standoff-kit",
    "name": "Heat-Shrink & Standoff Kit",
    "category": "Accessories",
    "description": "The small parts that make a prototype look and last like a product.",
    "specs": [
      {
        "label": "Heat shrink",
        "value": "assorted sizes"
      },
      {
        "label": "Standoffs",
        "value": "M2.5 and M3"
      }
    ],
    "art": "standoff",
    "tags": "mounting",
    "image": "",
    "visible": true
  }
];
