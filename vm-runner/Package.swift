// swift-tools-version: 6.0
import PackageDescription

let package = Package(
    name: "APEXVMRunner",
    platforms: [
        .macOS(.v13)
    ],
    products: [
        .executable(name: "apex-vm", targets: ["APEXVMRunner"])
    ],
    targets: [
        .executableTarget(
            name: "APEXVMRunner",
            path: "Sources/APEXVMRunner"
        )
    ]
)
