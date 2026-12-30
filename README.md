# Patiala Stories

A browser-based 3D tour of the Thapar campus in Patiala. This repository contains the playable static site, including textures, models and loading artwork. No build step or Node.js server is needed. The browser needs WebGL 2 and internet access to jsDelivr for Three.js.

## Deploy to Oracle Cloud

These steps assume a fresh, dedicated Canonical Ubuntu 24.04 VM with the standard OCI firewall and Apache default site. If your VM already hosts another site, configure a separate virtual host before copying anything into its document root.

1. In Oracle Cloud Infrastructure, create a Compute instance in a public subnet with a public IPv4 address and an internet gateway route. Save the SSH private key locally. Check the estimated cost before creating the instance.
2. In the subnet security list or the instance network security group, allow stateful ingress from `0.0.0.0/0` to TCP destination port `80`. Limit SSH on TCP `22` to your own public IP with a `/32` suffix.
3. Connect from PowerShell, substituting your actual private key path and IP.

```powershell
ssh -i "C:\path\to\oracle.key" ubuntu@YOUR_PUBLIC_IP
```

4. Run these commands inside the VM. The Git checkout stays outside the public directory. The archive publishes the committed files without the Git history.

```bash
sudo apt update
sudo apt install -y git apache2 curl iptables-persistent
git clone https://github.com/Divyam-11/GTAPatiala.git "$HOME/GTAPatiala"
cd "$HOME/GTAPatiala"
git archive HEAD | sudo tar --no-same-owner -x -C /var/www/html
sudo systemctl enable --now apache2
curl -fsS http://localhost/ | grep -i '<title>'
curl -fsSI http://localhost/pedestrians/leon.glb
```

5. On a standard OCI Ubuntu image, allow HTTP through the host firewall and persist the rule. If you manage the firewall separately, allow TCP 80 using your existing firewall manager instead.

```bash
sudo iptables -C INPUT -p tcp --dport 80 -m state --state NEW -j ACCEPT 2>/dev/null || sudo iptables -I INPUT 1 -p tcp --dport 80 -m state --state NEW -j ACCEPT
sudo netfilter-persistent save
```

6. Open `http://YOUR_PUBLIC_IP/` on another device. Wait for **Enter campus** and press **Q** to open the action wheel. For a public launch, point a domain at the VM, enable HTTPS with a trusted certificate and allow TCP 443 in both firewalls.

See [Oracle's Ubuntu web server guide](https://docs.oracle.com/en-us/iaas/Content/developer/apache-on-ubuntu/01oci-ubuntu-apache-summary.htm) and [SSH instructions](https://docs.oracle.com/en-us/iaas/Content/Compute/Tasks/connect-to-linux-instance.htm).

## Update after a push

Run on the VM. This replaces changed files and leaves previously published files in place if they were removed from Git.

```bash
cd "$HOME/GTAPatiala" && git pull --ff-only && git archive HEAD | sudo tar --no-same-owner -x -C /var/www/html
```

## Local preview

Run `python -m http.server 8123 --bind 127.0.0.1` from the repository root and visit http://localhost:8123/. Map and asset credits are available in **About & credits** on the loading screen. Third-party assets retain their respective rights.
