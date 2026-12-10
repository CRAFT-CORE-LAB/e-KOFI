import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../api/api_client.dart';
import '../models.dart';
import '../state/session.dart';
import '../theme.dart';
import '../widgets.dart';

class WalletScreen extends StatefulWidget {
  const WalletScreen({super.key, required this.studentId});

  final String studentId;

  @override
  State<WalletScreen> createState() => _WalletScreenState();
}

class _WalletScreenState extends State<WalletScreen> {
  WalletDetail? wallet;
  String? error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      wallet = await context.read<SessionController>().api.wallet(widget.studentId);
      error = null;
    } on ApiException catch (e) {
      error = e.message;
    }
    if (mounted) setState(() {});
  }

  @override
  Widget build(BuildContext context) {
    final wallet = this.wallet;
    return Scaffold(
      appBar: AppBar(title: const Text('Wallet')),
      body: wallet == null
          ? Center(child: error != null ? ErrorBanner(message: error!) : const LoadingView())
          : ListView(
              padding: const EdgeInsets.fromLTRB(16, 8, 16, 32),
              children: [
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(20),
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(wallet.student.fullName, style: const TextStyle(fontWeight: FontWeight.w700, fontSize: 18)),
                        Text(wallet.student.studentCode, style: const TextStyle(color: muted)),
                        const SizedBox(height: 12),
                        const Text('Available', style: TextStyle(color: muted)),
                        Text(
                          rwf(wallet.balanceRwf),
                          style: const TextStyle(fontSize: 32, fontWeight: FontWeight.w800, color: navy, letterSpacing: -0.8),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(height: 24),
                const Text('History', style: TextStyle(fontWeight: FontWeight.w700, fontSize: 18, color: navy)),
                const SizedBox(height: 8),
                if (wallet.history.isEmpty)
                  const EmptyState(
                    icon: Icons.receipt_long_outlined,
                    title: 'No activity yet',
                    message: 'Meals and top-ups will show here.',
                  )
                else
                  ...wallet.history.map(
                    (event) => Card(
                      child: ListTile(
                        title: Text(friendlyEvent(event.type), style: const TextStyle(fontWeight: FontWeight.w600)),
                        subtitle: Text(friendlyStatus(event.status), style: const TextStyle(color: muted)),
                        trailing: Text(rwf(event.amountRwf), style: const TextStyle(fontWeight: FontWeight.w700)),
                      ),
                    ),
                  ),
              ],
            ),
    );
  }
}
