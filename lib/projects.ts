export type Project = {
  slug: string
  title: string
  subtitle: string
  category: 'Applied AI' | 'Research'
  label: string
  description: string
  image?: { src: string; alt: string; width: number; height: number; fit?: 'cover' | 'contain' }
  theme: 'forest' | 'clay' | 'ochre' | 'sage' | 'ink' | 'sand'
  stack: string[]
  metric: string
  metricLabel: string
  overview: string
  challenge: string
  approach: { title: string; text: string }[]
  outcome: string
  note?: string
  links: { label: string; url: string }[]
}

export const projects: Project[] = [
  {
    slug: 'twinflux', title: 'TwinFlux', subtitle: 'A digital twin for EV energy.',
    category: 'Applied AI', label: 'Digital twin · Data & ML platform', theme: 'forest',
    description: 'An EV intelligence platform for predicting trip energy use and arrival battery charge from road, weather, and driving conditions. I built the physics engine, SUMO data generation pipeline, AutoML workflow, and technical RAG assistant, connected through a FastAPI backend and Next.js interface.',
    image: { src: '/assets/twinflux.jpg', alt: 'White electric car driving beside a mountain lake', width: 2560, height: 1600 },
    stack: ['Python', 'FastAPI', 'Next.js', 'PyTorch', 'LangChain', 'SUMO', 'scikit-learn', 'Optuna', 'MLflow', 'Milvus', 'Docker'],
    metric: 'End to end', metricLabel: 'From simulation to energy prediction',
    overview: 'TwinFlux is a solo EV intelligence platform combining a custom physics engine, trip planning, synthetic dataset generation, automated model training, and a retrieval-grounded technical assistant. I built the simulation and learning workflows, FastAPI backend, Next.js interface, and Docker infrastructure.',
    challenge: 'An EV’s energy use depends on more than distance. Vehicle characteristics, the route, temperature, and driving conditions all matter. A useful system needs a physical foundation, reproducible data, and a way to compare predictions against real trips.',
    approach: [
      { title: 'Model trip energy', text: 'Compute aerodynamic drag, rolling resistance, road grade, acceleration, regenerative braking, and auxiliary loads. Combine OpenStreetMap routes, driving profiles, and weather with vehicle-specific parameters to estimate trip energy and arrival SoC.' },
      { title: 'Connect simulation to learning', text: 'Generate labeled driving datasets with SUMO and store versioned snapshots in MinIO. Use Optuna to search classical model families and a PyTorch PINN for segment energy, select models by MAE, and track experiments in MLflow.' },
      { title: 'Build the application', text: 'Connect a FastAPI backend to a Next.js interface for trip planning, vehicle management, dataset generation, training, and inference. Add a LangChain/Milvus assistant over a personally authored knowledge base, with streamed Gemini responses, and package the platform in Docker Compose.' },
    ],
    outcome: 'An integrated platform for trip energy prediction, synthetic dataset generation, automated model training, and technical assistance. Evaluation uses DEVRT Nissan Leaf trip recordings, with separate measured-speed replay and generated-speed-profile protocols.',
    note: 'Live vehicle telemetry integration is an architectural direction; the current platform focuses on simulation and historical trip validation.',
    links: [{ label: 'Explore the source', url: 'https://github.com/Chabachib/Twin-Flux' }],
  },
  {
    slug: 'eeg-emotion-detection', title: 'EEG Emotion Detection', subtitle: 'Emotion detection from EEG.',
    category: 'Research', label: 'Published research · Sensors (MDPI)', theme: 'clay',
    description: 'EEG emotion classification using the DEAP dataset, from FFT band-power features to model evaluation. I compared CNN, GRU, and BiLSTM networks with classical classifiers, and built a Streamlit replay simulator that visualizes multichannel recordings alongside CNN-based valence, arousal, and emotion predictions.',
    image: { src: '/assets/eeg.jpg', alt: 'Illustration of EEG recording and emotion analysis with a sensor cap and monitoring screens', width: 1536, height: 1024 },
    stack: ['Python', 'TensorFlow/Keras', 'scikit-learn', 'Streamlit', 'PyEEG', 'CNN', 'GRU', 'BiLSTM'],
    metric: '91–94%', metricLabel: 'Published neural-model test accuracies',
    overview: 'An EEG emotion classification project using the DEAP dataset, spanning spectral feature extraction, classical and neural model comparisons, and an interactive replay simulator. The work contributed to a coauthored Sensors publication, where my credited contribution is methodology.',
    challenge: 'EEG recordings are noisy, high-dimensional time series. Learning useful patterns requires attention to signal representation, temporal structure, and how the models are evaluated.',
    approach: [
      { title: 'Extract spectral features', text: 'Process windowed DEAP recordings with PyEEG to extract FFT band-power features across selected EEG channels, normalize the features, and prepare binary valence and arousal labels.' },
      { title: 'Compare emotion classifiers', text: 'Benchmark KNN, SVM, decision tree, and random forest classifiers alongside CNN, GRU, and BiLSTM networks built with TensorFlow/Keras.' },
      { title: 'Make predictions visible', text: 'Build a Streamlit simulator that replays recorded DEAP signals, plots multiple EEG channels, and applies the CNN to display valence, arousal, and mapped emotion predictions over time.' },
    ],
    outcome: 'Published in Sensors in 2025. Table 4 reports test accuracies of 91% for CNN, 93% for GRU, and 94% for BiLSTM under the paper’s experimental setup.',
    note: 'The results are specific to the paper’s dataset and evaluation protocol; they do not establish subject-independent generalization or clinical performance.',
    links: [{ label: 'Read the paper', url: 'https://doi.org/10.3390/s25061827' }, { label: 'Explore the source', url: 'https://github.com/Chabachib/EEG-Based-Emotion-Detection' }],
  },
  {
    slug: 'pinn-battery', title: 'PINN Battery SoC Estimator', subtitle: 'Physics-informed battery estimation.',
    category: 'Applied AI', label: 'Physics-informed ML · Energy', theme: 'sage',
    description: 'A battery state-of-charge estimator for the eMule digital twin. I trained a PyTorch PINN using CARLA-based simulation data and a Coulomb Counting physics loss, then connected inference to InfluxDB to compare predicted and simulated SoC and track deviations in Grafana.',
    image: { src: '/assets/emule.jpg', alt: 'Red Kawasaki Mule utility vehicle outdoors', width: 1402, height: 1122, fit: 'cover' },
    stack: ['Python', 'PyTorch', 'CARLA', 'InfluxDB', 'Grafana', 'NumPy', 'pandas', 'scikit-learn', 'Docker'],
    metric: 'Physics-informed', metricLabel: 'Battery state-of-charge estimation',
    overview: 'A PyTorch PINN trained to estimate the eMule battery’s SoC trajectory from simulation time. The training loss combines simulated SoC values with a Coulomb Counting residual based on current and pack capacity. The trained network is connected to a monitoring pipeline for simulated telemetry.',
    challenge: 'Estimate battery state of charge while incorporating the relationship between current, capacity, and charge depletion into training, then connect model predictions to the digital twin’s telemetry workflow.',
    approach: [
      { title: 'Generate battery telemetry', text: 'Use CARLA vehicle motion and road grade to drive a Python battery model for the eMule’s 14S70P pack, generating current, voltage, temperature, and SoC data.' },
      { title: 'Train with physical structure', text: 'Normalize simulation time, SoC, and current, then train a Tanh network in PyTorch. Use automatic differentiation to compute the SoC derivative and combine a Coulomb Counting residual with the data-fitting loss.' },
      { title: 'Connect inference to monitoring', text: 'Load the trained model and scalers, read new simulation records from InfluxDB, and compare predicted SoC with simulated values. Store predictions and absolute deviation scores for Grafana monitoring.' },
    ],
    outcome: 'A trained SoC trajectory model and inference service connected to simulated eMule telemetry, with exported model/scaler artifacts and prediction deviation scores stored in InfluxDB.',
    note: 'The training notebook evaluates the fitted simulated trajectory; performance on unseen driving cycles is not established there.',
    links: [{ label: 'Explore the source', url: 'https://github.com/Chabachib/Digital-Twin-Internship' }],
  },
  {
    slug: 'gan-sim', title: 'GAN-Sim', subtitle: 'Human-like mouse movement from a GAN.',
    category: 'Applied AI', label: 'Generative models · Computer vision', theme: 'ink',
    image: { src: '/assets/csgo.jpg', alt: 'Counter-Strike: Global Offensive key art with two armed soldiers', width: 800, height: 400 },
    description: 'A CS:GO research project inspired by the GAN-Aimbots paper, which studies machine-learning cheats so that games can defend against them. We trained a GAN to move the mouse the way a person does, and ran it only on a private server against bots. To locate opponents, I prepared our dataset of 10,000+ gameplay images and trained a PyTorch ResNet-50 model, with YOLO experiments alongside.',
    stack: ['Python', 'PyTorch', 'GAN', 'OpenCV', 'Ultralytics YOLO', 'ResNet-50', 'Torchvision', 'scikit-learn'],
    metric: '10,000+', metricLabel: 'Custom gameplay images',
    overview: 'GAN-Sim is our own version of an idea from the GAN-Aimbots paper, built with teammates and run only on a private server against bots. A GAN imitates how a person moves the mouse, and a detection model locates opponents on screen. I implemented frame extraction, annotation conversion, dataset splitting, PyTorch model training, and inference visualization.',
    challenge: 'Generate mouse movement that looks like a person’s, and locate opponents in gameplay images using a dataset we had to create ourselves.',
    approach: [
      { title: 'Imitate mouse movement', text: 'Train a GAN to generate mouse movement that resembles a person’s.' },
      { title: 'Create the dataset', text: 'Build a custom dataset of 10,000+ gameplay images with teammates. Extract frames with OpenCV, convert Pascal VOC annotations into normalized YOLO coordinates, and organize training, validation, and test splits.' },
      { title: 'Experiment with detection models', text: 'Implement PyTorch training for a pretrained ResNet-50 backbone with a custom bounding-box regression head, and explore pretrained YOLO inference through Ultralytics.' },
      { title: 'Visualize predictions', text: 'Implement image and video inference, rescale normalized predictions to the source frame, and draw bounding-box overlays with OpenCV.' },
    ],
    outcome: 'A research prototype combining GAN-generated mouse movement with opponent detection trained on a custom dataset of 10,000+ gameplay images.',
    note: 'Run only on a private server against bots, never against other players.',
    links: [{ label: 'The paper that inspired it', url: 'https://arxiv.org/abs/2205.07060' }],
  },
  {
    slug: 'self-driving-car', title: 'Self-Driving Car', subtitle: 'Lane following on a Raspberry Pi.',
    category: 'Applied AI', label: 'Computer vision · Robotics', theme: 'ochre',
    image: { src: '/assets/self-driving-car.jpg', alt: 'Small home-built robot car with yellow wheels, a Raspberry Pi camera on a wire mast and an ultrasonic sensor', width: 600, height: 450 },
    description: 'A small car driven by a Raspberry Pi and a camera, built with friends in 2024. We drove it by joystick to record camera frames with their steering values, then tested two ways to keep it in its lane: steering from Canny edges and Hough lines, and a CNN that predicts the turn from each frame.',
    stack: ['Python', 'OpenCV', 'TensorFlow/Keras', 'Raspberry Pi', 'NumPy', 'Pygame'],
    metric: 'Raspberry Pi', metricLabel: 'Camera, motors and steering on one board',
    overview: 'A miniature car built with friends around a Raspberry Pi 4, a camera and a motor driver. It follows a lane using either classical computer vision or a convolutional network.',
    challenge: 'Keep a small car in its lane using one camera and the limited computing power of a Raspberry Pi.',
    approach: [
      { title: 'Drive and record', text: 'Control the motors over GPIO with a joystick, and save camera frames together with their steering values.' },
      { title: 'Steer from lane lines', text: 'Find lane lines with Canny edges and the Hough transform, then turn the offset between the lane centre and the car into a steering angle.' },
      { title: 'Steer from a network', text: 'Load a Keras CNN on the car to predict the turn from each camera frame.' },
    ],
    outcome: 'A working miniature car with two lane-following methods, one based on lane geometry and one learned from recorded driving.',
    links: [],
  },
  {
    slug: 'building-edge-detection', title: 'Urban Building Edge Detection', subtitle: 'Edge detection tuned by reinforcement learning.',
    category: 'Applied AI', label: 'Computer vision · Reinforcement learning', theme: 'ink',
    image: { src: '/assets/building-edges.jpg', alt: 'Glass tower seen from below, its facade forming zig-zag lines against the sky', width: 640, height: 640 },
    description: 'A 2024 course project that finds building edges in street-level photos. A DQN agent built with PyTorch and Gym looks at each image’s brightness, contrast and texture, then picks the filter, contrast and threshold settings. It is rewarded when the result matches the reference edges.',
    stack: ['Python', 'PyTorch', 'OpenCV', 'Gym', 'scikit-image', 'Streamlit'],
    metric: 'DQN', metricLabel: 'Image settings chosen per photo',
    overview: 'A course project that uses a Deep Q-Network to choose image-processing settings for each street-level photo before its building edges are detected, with a Streamlit app to try it on new images.',
    challenge: 'Fixed edge detection settings work on some photos and fail on others, because light, contrast and texture change from one image to the next.',
    approach: [
      { title: 'Describe the image', text: 'Summarise each photo with six statistics covering brightness, spread and texture, used as the agent’s state.' },
      { title: 'Choose the settings', text: 'Let the agent set the bilateral filter, CLAHE contrast, Gaussian blur and threshold.' },
      { title: 'Reward good edges', text: 'Score each result against the reference with structural similarity and edge agreement.' },
    ],
    outcome: 'A trained agent that picks processing settings per image, with a Streamlit app that shows the original, the processed image and the detected edges.',
    links: [],
  },
  {
    slug: 'botanytour-ar', title: 'BotanyTour AR', subtitle: 'Augmented reality in the botanical garden.',
    category: 'Research', label: 'Published research · Springer LNNS', theme: 'sand',
    image: { src: '/assets/ar-garden.jpg', alt: 'Phone held up in a garden, identifying a bird of paradise plant on screen', width: 1798, height: 875 },
    description: 'A mobile guide to the FSSM botanical garden, built with Flutter and a Flask/MongoDB backend. I implemented location-based plant discovery, OCR plaque scanning, French/English text-to-speech, a 3D avatar guide, and an interactive globe for exploring plant origins.',
    stack: ['Flutter', 'Flask', 'MongoDB', 'OCR', 'Text-to-speech', '3D visualization'],
    metric: 'Published', metricLabel: 'Springer LNNS · 2025',
    overview: 'A Flutter mobile guide for the FSSM botanical garden, backed by Flask and MongoDB. I built the app, backend, OCR workflow, multilingual audio, and 3D features, sharing the implementation with teammates. The project is documented in the coauthored Springer chapter Fostering Innovative Learning Through Augmented Reality.',
    challenge: 'Help garden visitors identify nearby plants and explore their characteristics and origins through text, audio, and interactive visual features.',
    approach: [
      { title: 'Build the app and backend', text: 'Implement the Flutter app, including authentication and feedback screens, and build Flask APIs backed by MongoDB to serve plant information.' },
      { title: 'Identify plants in place', text: 'Use location-based discovery to find nearby plants, and scan identification plaques with OCR to retrieve the corresponding plant details.' },
      { title: 'Add audio and 3D exploration', text: 'Integrate French/English text-to-speech, a 3D avatar guide, and an interactive globe that shows plant origins.' },
    ],
    outcome: 'A botanical garden guide combining mobile development, OCR, multilingual audio, and 3D exploration, documented in a coauthored chapter published in Springer’s Lecture Notes in Networks and Systems series in 2025.',
    links: [{ label: 'Read the chapter', url: 'https://doi.org/10.1007/978-3-031-94623-3_37' }],
  },
]
