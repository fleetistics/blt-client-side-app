import UIKit
import React

class SceneDelegate: UIResponder, UIWindowSceneDelegate {
  var window: UIWindow?

  func scene(
    _ scene: UIScene,
    willConnectTo session: UISceneSession,
    options connectionOptions: UIScene.ConnectionOptions
  ) {
    guard let windowScene = scene as? UIWindowScene,
          let appDelegate = UIApplication.shared.delegate as? AppDelegate,
          let factory = appDelegate.reactNativeFactory else { return }

    let window = UIWindow(windowScene: windowScene)
    // Same blue as the splash/JS background: never show a black window while JS starts or the splash fades.
    window.backgroundColor = UIColor(red: 0x25/255.0, green: 0x63/255.0, blue: 0xEB/255.0, alpha: 1)
    self.window = window
    appDelegate.window = window

    factory.startReactNative(
      withModuleName: "BLT",
      in: window,
      launchOptions: nil
    )

    // Too early for react-native-splash-view (it needs a foreground scene), so this usually does nothing:
    // sceneWillEnterForeground retries. Without the splash overlay the system launch screen would be followed by an empty
    // window until JS draws.
    splashPending = true
    showSplashIfNeeded()

    // Cold-launch deep links
    if let url = connectionOptions.urlContexts.first?.url {
      RCTLinkingManager.application(UIApplication.shared, open: url, options: [:])
    }
    if let activity = connectionOptions.userActivities.first {
      RCTLinkingManager.application(UIApplication.shared, continue: activity, restorationHandler: { _ in })
    }
  }

  private var splashPending = false

  /// Shows the native splash overlay once per cold start, as soon as the scene allows it.
  private func showSplashIfNeeded() {
    guard splashPending, let appDelegate = UIApplication.shared.delegate as? AppDelegate else { return }
    appDelegate.showSplashScreen()
    let shown = UIApplication.shared.connectedScenes
      .compactMap { $0 as? UIWindowScene }
      .flatMap { $0.windows }
      .contains { $0.windowLevel == UIWindow.Level.alert + 1 }
    if shown { splashPending = false }
  }

  func sceneWillEnterForeground(_ scene: UIScene) { showSplashIfNeeded() }

  func sceneDidBecomeActive(_ scene: UIScene) {
    showSplashIfNeeded()
    splashPending = false // never show it again on later foregrounds
  }

  func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
    for context in URLContexts {
      RCTLinkingManager.application(UIApplication.shared, open: context.url, options: [:])
    }
  }

  func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
    RCTLinkingManager.application(UIApplication.shared, continue: userActivity, restorationHandler: { _ in })
  }
}
