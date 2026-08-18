# SENTINEL

SENTINEL is a mobile companion app for smart home automation, built with React Native and Expo Router. It connects to ESP32-based hardware nodes to provide real-time monitoring and control of home automation systems.

## Overview

The app communicates with an ESP32 microcontroller running a local HTTP server, sending commands to control connected appliances and receiving status updates from sensors distributed across the home network.

## Features

- Real-time appliance control via local network communication
- Persistent user settings and preferences
- Toast notification system for command feedback
- Custom theming support
- Multi-node hardware monitoring

## Tech Stack

- React Native
- Expo Router
- TypeScript
- AsyncStorage for local persistence

## Getting Started

### Prerequisites

Ensure you have Node.js and npm installed on your system.

### Installation

Install project dependencies:

```bash
npm install
```

### Running the App

Start the development server:

```bash
npx expo start
```

This will open the Expo development tools, where you can choose to run the app in:

- A development build
- An Android emulator
- An iOS simulator
- Expo Go, for quick testing without a native build

## Project Structure

This project uses Expo's file-based routing system. Screens and navigation are defined by the file structure within the `app` directory.

## Hardware Requirements

SENTINEL is designed to communicate with an ESP32-based home automation controller running a local HTTP server on port 8080. Ensure your device is connected to the same network as the ESP32 node for the app to function correctly.

## License

This project is licensed under the MIT License.

## Contact

Caleb Iheosonye
Email: calebiheosonye@gmail.com
GitHub: [@Caleb2006-Iheosonye](https://github.com/Caleb2006-Iheosonye)
