import 'package:flutter/material.dart';

void main() {
  runApp(const SynapseApp());
}

class SynapseApp extends StatelessWidget {
  const SynapseApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Synapse',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        brightness: Brightness.dark,
        primaryColor: Colors.deepPurpleAccent,
        scaffoldBackgroundColor: const Color(0xFF121212),
        fontFamily: 'Roboto', 
      ),
      home: const HomeScreen(),
    );
  }
}

// ==========================================
// 1. THE DATA MODEL & CONTENT
// ==========================================
class Topic {
  final String title;
  final String concept;
  final String formula;
  final String analogy;
  final bool hasGame;

  Topic({
    required this.title,
    required this.concept,
    required this.formula,
    required this.analogy,
    this.hasGame = false,
  });
}

// --- DUAL NATURE: COMPLETE DATA FROM ALLEN PDF ---
final List<Topic> dualNatureTopics = [
  Topic(
    title: "1. Photoelectric Effect & Emission",
    concept: "Phenomenon of ejecting electrons by light of suitable frequency. Discovered by Hertz, laws by Lenard. Types of emission:\n• Thermionic: By heating metal.\n• Field: By strong electric field (10^8 V/m).\n• Photo-electric: By light of suitable frequency.",
    formula: "Work Function (\u03D5) = Minimum energy required to escape from metal surface.",
    analogy: "Thermionic is like boiling water to steam. Field is like pulling a magnet to a fridge. Photoelectric is like a battering ram (photon) knocking a door down.",
  ),
  Topic(
    title: "2. Quantum Theory & Photons",
    concept: "Energy propagates in packets called photons. Energy is directly proportional to frequency. Rest mass of photon is zero. Effective mass is inversely proportional to wavelength (Violet has more mass than Red).",
    formula: "E = h\u03BD = hc/\u03BB = 12400/\u03BB (eV-\u00C5)\np = h/\u03BB\nEffective mass m = h/(c\u03BB)",
    analogy: "Wave theory says light is a continuous river. Quantum theory says it's a machine gun firing water pellets (photons).",
    hasGame: true,
  ),
  Topic(
    title: "3. Intensity & Radiation Pressure",
    concept: "Intensity (I) is energy per unit area per unit time. Photons carry momentum and exert force.\n• Perfectly Reflecting: Force = 2P/c, Pressure = 2I/c.\n• Perfectly Absorbing: Force = P/c, Pressure = I/c.",
    formula: "I = P/A = n(h\u03BD)/A\nF(reflect) = 2P/c\nF(absorb) = P/c",
    analogy: "Throwing a tennis ball at a wall (absorbing) vs throwing a bouncy ball (reflecting). The bouncy ball pushes the wall twice as hard.",
  ),
  Topic(
    title: "4. Lenard's Experiment & Graphs",
    concept: "Stopping potential (V0) is the minimum negative voltage to stop fastest electrons. K_max = eV0.\n• Intensity increases: Current increases, V0 unchanged.\n• Frequency increases: V0 increases, current unchanged.\n• Time lag: Zero (~10^-9 s), it is instantaneous.",
    formula: "K_max = eV0\ni_s \u221D Intensity\nV0 \u221D Frequency",
    analogy: "Stopping potential is like a speed bump on a hill. Only the fastest cars (electrons) can make it over. Slowing down the traffic rate (intensity) doesn't change the top speed of the fastest car.",
  ),
  Topic(
    title: "5. Failure of Wave Theory",
    concept: "Wave theory failed because:\n1. It predicts time lag (electrons need time to accumulate energy), but emission is instantaneous.\n2. It predicts V0 depends on intensity, but it doesn't.\n3. It predicts emission at any frequency, but threshold frequency exists.",
    formula: "No valid formula here — Wave Theory FAILED.",
    analogy: "Wave theory is like trying to fill a bucket drop by drop to make it overflow. But Einstein proved it's like getting hit by a water balloon instantly.",
  ),
  Topic(
    title: "6. Einstein's Equation & Graphs",
    concept: "Light consists of quanta. One photon interacts with one electron. Kinetic energy cannot be negative, so hv > \u03D5.\n• Slope of K(max) vs frequency graph is h (same for all metals).\n• Slope of V0 vs frequency graph is h/e.\n• Quantum efficiency = n(e)/n(ph).",
    formula: "K_max = h\u03BD - \u03D5\nV0 = (h/e)\u03BD - (\u03D5/e)\nQuantum Efficiency = n(e)/n(ph)",
    analogy: "Like gravitation and electrostatics: different constants, same inverse-square shape. Here, all metals share the same slope 'h' on a graph, just different y-intercepts (\u03D5).",
  ),
];

// ==========================================
// 2. UI SCREENS
// ==========================================
class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: const Text('Synapse 🧬⚡', style: TextStyle(fontWeight: FontWeight.bold, letterSpacing: 1.2)),
        centerTitle: true,
        elevation: 0,
      ),
      body: ListView(
        padding: const EdgeInsets.all(16.0),
        children: [
          _buildSubjectHeader('Physics', Colors.blueAccent),
          _buildChapterCard(
            context, 
            'Modern Physics: Dual Nature', 
            '6 Topics • Fully Loaded', 
            () => Navigator.push(context, MaterialPageRoute(builder: (context) => const ChapterScreen()))
          ),
          _buildChapterCard(context, 'Modern Physics: Atoms', 'Awaiting PDF text', null),
          _buildChapterCard(context, 'Modern Physics: Nuclei', 'Awaiting PDF text', null),
          _buildChapterCard(context, 'Semiconductors', 'Awaiting PDF text', null),
          
          const SizedBox(height: 30),
          _buildSubjectHeader('Biology', Colors.greenAccent),
          _buildChapterCard(context, 'Biotechnology', 'Awaiting PDF text', null),
          _buildChapterCard(context, 'Principles of Inheritance', 'Awaiting PDF text', null),
        ],
      ),
    );
  }

  Widget _buildSubjectHeader(String title, Color color) {
    return Padding(
      padding: const EdgeInsets.only(top: 20, bottom: 10),
      child: Text(title, style: TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: color)),
    );
  }

  Widget _buildChapterCard(BuildContext context, String title, String subtitle, VoidCallback? onTap) {
    return Card(
      color: const Color(0xFF1E1E1E),
      margin: const EdgeInsets.only(bottom: 12),
      elevation: 4,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
      child: ListTile(
        contentPadding: const EdgeInsets.all(16),
        title: Text(title, style: const TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
        subtitle: Padding(
          padding: const EdgeInsets.only(top: 8.0),
          child: Text(subtitle, style: const TextStyle(color: Colors.grey)),
        ),
        trailing: Icon(
          onTap != null ? Icons.arrow_forward_ios : Icons.lock, 
          color: onTap != null ? Colors.deepPurpleAccent : Colors.grey
        ),
        onTap: onTap,
      ),
    );
  }
}

class ChapterScreen extends StatelessWidget {
  const ChapterScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Dual Nature of Matter')),
      body: ListView.builder(
        padding: const EdgeInsets.all(16.0),
        itemCount: dualNatureTopics.length,
        itemBuilder: (context, index) {
          final topic = dualNatureTopics[index];
          return Card(
            color: const Color(0xFF1E1E1E),
            margin: const EdgeInsets.only(bottom: 12),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            child: ListTile(
              title: Text(topic.title, style: const TextStyle(fontWeight: FontWeight.bold)),
              trailing: Icon(
                topic.hasGame ? Icons.gamepad : Icons.menu_book, 
                color: topic.hasGame ? Colors.greenAccent : Colors.deepPurpleAccent
              ),
              onTap: () => Navigator.push(context, MaterialPageRoute(builder: (context) => TopicDetailScreen(topic: topic))),
            ),
          );
        },
      ),
    );
  }
}

class TopicDetailScreen extends StatelessWidget {
  final Topic topic;
  const TopicDetailScreen({super.key, required this.topic});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(topic.title, style: const TextStyle(fontSize: 18))),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            _buildCard(
              title: "Concept Summary",
              content: topic.concept,
              icon: Icons.lightbulb,
              color: Colors.amberAccent,
            ),
            const SizedBox(height: 16),
            _buildCard(
              title: "Formulas to Master",
              content: topic.formula,
              icon: Icons.functions,
              color: Colors.lightBlueAccent,
            ),
            const SizedBox(height: 16),
            _buildCard(
              title: "The Synapse (Analogy)",
              content: topic.analogy,
              icon: Icons.psychology,
              color: Colors.greenAccent,
            ),
            const SizedBox(height: 30),
            
            if (topic.hasGame)
              ElevatedButton(
                style: ElevatedButton.styleFrom(
                  backgroundColor: Colors.deepPurpleAccent,
                  padding: const EdgeInsets.symmetric(vertical: 16),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12))
                ),
                onPressed: () {
                  Navigator.push(context, MaterialPageRoute(builder: (context) => const PhotonGameScreen()));
                },
                child: const Text('PLAY MINI-GAME', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
              )
          ],
        ),
      ),
    );
  }

  Widget _buildCard({required String title, required String content, required IconData icon, required Color color}) {
    return Container(
      decoration: BoxDecoration(
        color: const Color(0xFF1E1E1E),
        borderRadius: BorderRadius.circular(12),
        border: Border.all(color: color.withOpacity(0.3), width: 1),
      ),
      padding: const EdgeInsets.all(16.0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Icon(icon, color: color, size: 28),
              const SizedBox(width: 10),
              Text(title, style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold, color: color)),
            ],
          ),
          const Divider(color: Colors.grey, height: 24),
          Text(content, style: const TextStyle(fontSize: 16, height: 1.5)),
        ],
      ),
    );
  }
}

// ==========================================
// 3. THE MINI-GAME (Photon Slider)
// ==========================================
class PhotonGameScreen extends StatefulWidget {
  const PhotonGameScreen({super.key});

  @override
  State<PhotonGameScreen> createState() => _PhotonGameScreenState();
}

class _PhotonGameScreenState extends State<PhotonGameScreen> {
  double wavelengthNm = 550;

  @override
  Widget build(BuildContext context) {
    double energyEv = 1240 / wavelengthNm;
    
    Color lightColor;
    if (wavelengthNm < 450) { lightColor = Colors.deepPurpleAccent; }
    else if (wavelengthNm < 495) { lightColor = Colors.blueAccent; }
    else if (wavelengthNm < 570) { lightColor = Colors.greenAccent; }
    else if (wavelengthNm < 590) { lightColor = Colors.yellowAccent; }
    else if (wavelengthNm < 620) { lightColor = Colors.orangeAccent; }
    else { lightColor = Colors.redAccent; }

    return Scaffold(
      appBar: AppBar(title: const Text('Mission: The Photon')),
      body: Padding(
        padding: const EdgeInsets.all(24.0),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Text(
              "Drag the slider to change the wavelength of light.",
              textAlign: TextAlign.center,
              style: TextStyle(fontSize: 18, color: Colors.grey),
            ),
            const SizedBox(height: 40),
            AnimatedContainer(
              duration: const Duration(milliseconds: 100),
              height: 150,
              width: 150,
              decoration: BoxDecoration(
                shape: BoxShape.circle,
                color: lightColor,
                boxShadow: [
                  BoxShadow(color: lightColor.withOpacity(0.5), blurRadius: 40, spreadRadius: 10)
                ],
              ),
              child: const Icon(Icons.lightbulb, size: 80, color: Colors.white),
            ),
            const SizedBox(height: 40),
            Container(
              padding: const EdgeInsets.all(16),
              decoration: BoxDecoration(
                color: const Color(0xFF1E1E1E),
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: Colors.deepPurpleAccent),
              ),
              child: Column(
                children: [
                  Text(
                    "Wavelength (\u03BB) = ${wavelengthNm.toStringAsFixed(0)} nm",
                    style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold),
                  ),
                  const SizedBox(height: 10),
                  Text(
                    "Energy (E) = ${energyEv.toStringAsFixed(2)} eV",
                    style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold, color: Colors.amberAccent),
                  ),
                  const SizedBox(height: 10),
                  const Text("Formula: E = 1240 / \u03BB(nm)", style: TextStyle(fontSize: 14, color: Colors.grey)),
                ],
              ),
            ),
            const SizedBox(height: 40),
            Slider(
              value: wavelengthNm,
              min: 400,
              max: 700,
              activeColor: lightColor,
              inactiveColor: Colors.grey,
              onChanged: (value) { setState(() { wavelengthNm = value; }); },
            ),
            const Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Text("400nm (Violet)", style: TextStyle(color: Colors.grey)),
                Text("700nm (Red)", style: TextStyle(color: Colors.grey)),
              ],
            )
          ],
        ),
      ),
    );
  }
}
