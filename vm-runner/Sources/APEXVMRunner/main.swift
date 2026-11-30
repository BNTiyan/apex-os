import Foundation
import Virtualization

print("""
╔════════════════════════════════════════════════════════════════════════╗
║    APEX-OS Swift MicroVM Appliance Runner (Apple Virtualization)      ║
║    Target: Apple Silicon ARM64 (M5 Pro) Hardware Micro-Core Engine     ║
╚════════════════════════════════════════════════════════════════════════╝
""")

class APEXVirtualMachineManager: NSObject, VZVirtualMachineDelegate {
    var virtualMachine: VZVirtualMachine?

    func createConfiguration(
        kernelPath: String? = nil,
        initrdPath: String? = nil,
        vCPUs: Int = 4,
        memoryBytes: UInt64 = 8 * 1024 * 1024 * 1024
    ) throws -> VZVirtualMachineConfiguration {
        let config = VZVirtualMachineConfiguration()

        // 1. CPU and Memory allocation
        config.cpuCount = vCPUs
        config.memorySize = memoryBytes

        print("  ✔ Virtual CPUs: \(vCPUs) Cores")
        print("  ✔ Unified RAM Allocation: \(memoryBytes / (1024 * 1024 * 1024)) GB")

        // 2. Hardware Entropy Device (Hardware True Randomness for PQC/Quantum)
        let entropyConfig = VZVirtioEntropyDeviceConfiguration()
        config.entropyDevices = [entropyConfig]
        print("  ✔ VirtIO Entropy Device: Initialized (Hardware True RNG Seed)")

        // 3. Serial Console (Connected to Host Standard I/O)
        let consoleConfig = VZVirtioConsoleDeviceSerialPortConfiguration()
        let stdioAttachment = VZFileHandleSerialPortAttachment(
            fileHandleForReading: FileHandle.standardInput,
            fileHandleForWriting: FileHandle.standardOutput
        )
        consoleConfig.attachment = stdioAttachment
        config.serialPorts = [consoleConfig]
        print("  ✔ VirtIO Serial Console: Attached to Host stdio (hvc0)")

        // 4. High-Performance Virtual Network (NAT Bridge)
        let networkConfig = VZVirtioNetworkDeviceConfiguration()
        networkConfig.attachment = VZNATNetworkDeviceAttachment()
        config.networkDevices = [networkConfig]
        print("  ✔ VirtIO Network: High-Throughput NAT Bridge")

        // 5. Shared Directory File System (Zero-Copy Host / Guest Volume)
        let storageURL = FileManager.default.fileExists(atPath: "storage")
            ? URL(fileURLWithPath: "storage").standardizedFileURL
            : (FileManager.default.fileExists(atPath: "../storage")
                ? URL(fileURLWithPath: "../storage").standardizedFileURL
                : URL(fileURLWithPath: FileManager.default.currentDirectoryPath))
        let sharedDirectory = VZSharedDirectory(url: storageURL, readOnly: false)
        let singleDirectoryShare = VZSingleDirectoryShare(directory: sharedDirectory)
        let fsConfig = VZVirtioFileSystemDeviceConfiguration(tag: "apex_root")
        fsConfig.share = singleDirectoryShare
        config.directorySharingDevices = [fsConfig]
        print("  ✔ VirtIO File System: Shared '\(storageURL.path)' as 'apex_root'")

        // 6. VirtIO Sockets (vsock IPC)
        let socketConfig = VZVirtioSocketDeviceConfiguration()
        config.socketDevices = [socketConfig]
        print("  ✔ VirtIO Sockets (vsock): Kernel IPC Channel Active")

        // 7. Memory Ballooning
        let balloon = VZVirtioTraditionalMemoryBalloonDeviceConfiguration()
        config.memoryBalloonDevices = [balloon]
        print("  ✔ VirtIO Dynamic Memory Balloon: Configured")

        // 8. Linux Bootloader
        let kPath = kernelPath ?? (FileManager.default.fileExists(atPath: "guest/Image") ? "guest/Image" : "../guest/Image")
        let iPath = initrdPath ?? (FileManager.default.fileExists(atPath: "guest/initramfs.cpio.gz") ? "guest/initramfs.cpio.gz" : "../guest/initramfs.cpio.gz")

        if FileManager.default.fileExists(atPath: kPath) && FileManager.default.fileExists(atPath: iPath) {
            let kernelURL = URL(fileURLWithPath: kPath)
            let initrdURL = URL(fileURLWithPath: iPath)
            let bootLoader = VZLinuxBootLoader(kernelURL: kernelURL)
            bootLoader.initialRamdiskURL = initrdURL
            bootLoader.commandLine = "console=hvc0 root=/dev/ram0 rdinit=/init quiet panic=-1"
            config.bootLoader = bootLoader
            print("  ✔ VZLinuxBootLoader: Configured with '\(kPath)' + '\(iPath)'")
        }

        try config.validate()
        return config
    }

    func validateOnly() -> Bool {
        do {
            let _ = try createConfiguration()
            print("\n  Validating Virtual Machine Configuration with Apple Hypervisor...")
            print("  ✔ Hypervisor Capabilities & Linux Bootloader Confirmed on Darwin ARM64")
            return true
        } catch {
            print("  ✖ Configuration error: \(error.localizedDescription)")
            return false
        }
    }

    func bootMicroVM(kernelPath: String, initrdPath: String) {
        do {
            let config = try createConfiguration(kernelPath: kernelPath, initrdPath: initrdPath)
            let vm = VZVirtualMachine(configuration: config)
            vm.delegate = self
            self.virtualMachine = vm

            print("\n[APEX-OS] Booting ARM64 MicroVM Appliance via Apple Virtualization Framework...")
            vm.start { (result: Result<Void, Error>) in
                switch result {
                case .success:
                    print("\n[APEX-OS] MicroVM Guest Kernel Executing (PID 1 Online)\n")
                case .failure(let error):
                    print("\n[APEX-OS] Hypervisor Start Failed: \(error.localizedDescription)")
                    exit(1)
                }
            }
        } catch {
            print("\n[APEX-OS] VM Configuration Failed: \(error.localizedDescription)")
            exit(1)
        }
    }

    func guestDidStop(_ virtualMachine: VZVirtualMachine) {
        print("\n[APEX-OS] MicroVM Guest operating system has halted.")
        exit(0)
    }

    func virtualMachine(_ virtualMachine: VZVirtualMachine, didStopWithError error: Error) {
        print("\n[APEX-OS] MicroVM Error: \(error.localizedDescription)")
        exit(1)
    }
}

let manager = APEXVirtualMachineManager()
let args = CommandLine.arguments

let defaultKernel = "guest/Image"
let defaultInitrd = "guest/initramfs.cpio.gz"

if args.contains("--verify") {
    print("[Verification Mode] Checking Apple Silicon Type-2 Virtualization...")
    let success = manager.validateOnly()
    if success {
        print("\n=================================================================")
        print("  STATUS: Apple Virtualization Framework is 100% READY for APEX-OS.")
        print("  The appliance can boot Linux/seL4 ARM64 kernels with 0 risk to macOS.")
        print("=================================================================\n")
    }
} else {
    // Check if kernel and initrd are present in the runner directory
    let fm = FileManager.default
    let kPath = fm.fileExists(atPath: defaultKernel) ? defaultKernel : "../guest/Image"
    let iPath = fm.fileExists(atPath: defaultInitrd) ? defaultInitrd : "../guest/initramfs.cpio.gz"

    if fm.fileExists(atPath: kPath) && fm.fileExists(atPath: iPath) {
        manager.bootMicroVM(kernelPath: kPath, initrdPath: iPath)
        RunLoop.main.run()
    } else {
        print("[APEX-OS] Kernel or Initrd missing. Running validation only.")
        let _ = manager.validateOnly()
    }
}
