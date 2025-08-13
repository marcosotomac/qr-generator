"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Card, CardContent } from "@/components/ui/card"
import { Download, QrCode, Sun, Moon, Settings } from "lucide-react"
import { useTheme } from "next-themes"
import QRCode from "qrcode"

export function QRGenerator() {
  const [text, setText] = useState("")
  const [qrCodeUrl, setQrCodeUrl] = useState("")
  const [isGenerating, setIsGenerating] = useState(false)
  const { theme, setTheme } = useTheme()

  // QR Customization options
  const [qrSize, setQrSize] = useState([280])
  const [qrMargin, setQrMargin] = useState([2])
  const [darkColor, setDarkColor] = useState("#000000")
  const [lightColor, setLightColor] = useState("#ffffff")
  const [errorLevel, setErrorLevel] = useState("M")
  const [format, setFormat] = useState("png")

  const generateQR = async () => {
    if (!text.trim()) return

    setIsGenerating(true)
    try {
      const options = {
        width: qrSize[0],
        margin: qrMargin[0],
        color: {
          dark: darkColor,
          light: lightColor,
        },
        errorCorrectionLevel: errorLevel as "L" | "M" | "Q" | "H",
        type: format as "png" | "jpeg" | "webp",
      }

      const url = await QRCode.toDataURL(text, options)
      setQrCodeUrl(url)
    } catch (error) {
      console.error("Error generating QR code:", error)
    } finally {
      setIsGenerating(false)
    }
  }

  const downloadQR = () => {
    if (!qrCodeUrl) return

    const link = document.createElement("a")
    link.download = `qr-code.${format}`
    link.href = qrCodeUrl
    link.click()
  }

  return (
    <div className="min-h-screen flex bg-background transition-colors duration-300">
      {/* Input Section - Left Side */}
      <div className="flex-1 flex items-center justify-center p-8 bg-muted/30">
        <div className="w-full max-w-md space-y-8">
          {/* Header with theme toggle */}
          <div className="text-center space-y-4">
            <div className="flex items-center justify-between mb-4">
              <QrCode className="w-12 h-12 text-muted-foreground" />
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="rounded-full"
              >
                <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
                <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
              </Button>
            </div>
            <h1 className="text-3xl font-serif font-medium text-foreground tracking-wide">QR Generator</h1>
            <p className="text-muted-foreground text-sm leading-relaxed font-sans font-light">
              Create customizable QR codes with advanced options
            </p>
          </div>

          {/* Text Input */}
          <div className="space-y-6">
            <div className="space-y-2">
              <Label className="text-sm text-muted-foreground font-sans font-medium">Enter text or URL</Label>
              <Input
                type="text"
                placeholder="Type something..."
                value={text}
                onChange={(e) => setText(e.target.value)}
                className="h-12 px-4 bg-background border-border focus:border-ring rounded-lg transition-all duration-200 font-sans"
                onKeyPress={(e) => e.key === "Enter" && generateQR()}
              />
            </div>

            {/* Customization Options */}
            <Card className="bg-card border-border">
              <CardContent className="p-4 space-y-4">
                <div className="flex items-center gap-2 mb-3">
                  <Settings className="w-4 h-4 text-muted-foreground" />
                  <Label className="text-sm font-medium">Customization</Label>
                </div>

                {/* Size Slider */}
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Size: {qrSize[0]}px</Label>
                  <Slider value={qrSize} onValueChange={setQrSize} max={400} min={150} step={10} className="w-full" />
                </div>

                {/* Margin Slider */}
                <div className="space-y-2">
                  <Label className="text-xs text-muted-foreground">Margin: {qrMargin[0]}</Label>
                  <Slider value={qrMargin} onValueChange={setQrMargin} max={10} min={0} step={1} className="w-full" />
                </div>

                {/* Colors */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Dark Color</Label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={darkColor}
                        onChange={(e) => setDarkColor(e.target.value)}
                        className="w-8 h-8 rounded border border-border cursor-pointer"
                      />
                      <Input
                        value={darkColor}
                        onChange={(e) => setDarkColor(e.target.value)}
                        className="h-8 text-xs font-mono"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Light Color</Label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={lightColor}
                        onChange={(e) => setLightColor(e.target.value)}
                        className="w-8 h-8 rounded border border-border cursor-pointer"
                      />
                      <Input
                        value={lightColor}
                        onChange={(e) => setLightColor(e.target.value)}
                        className="h-8 text-xs font-mono"
                      />
                    </div>
                  </div>
                </div>

                {/* Error Level & Format */}
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Error Level</Label>
                    <Select value={errorLevel} onValueChange={setErrorLevel}>
                      <SelectTrigger className="h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="L">Low (7%)</SelectItem>
                        <SelectItem value="M">Medium (15%)</SelectItem>
                        <SelectItem value="Q">Quartile (25%)</SelectItem>
                        <SelectItem value="H">High (30%)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs text-muted-foreground">Format</Label>
                    <Select value={format} onValueChange={setFormat}>
                      <SelectTrigger className="h-8">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="png">PNG</SelectItem>
                        <SelectItem value="jpeg">JPEG</SelectItem>
                        <SelectItem value="webp">WebP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button
              onClick={generateQR}
              disabled={!text.trim() || isGenerating}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg font-sans font-medium transition-all duration-200"
            >
              {isGenerating ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                  Generating...
                </div>
              ) : (
                "Generate QR"
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Output Section - Right Side */}
      <div className="flex-1 flex items-center justify-center p-8 bg-muted/10">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="text-xl font-serif font-medium text-foreground mb-6">Your QR Code</h2>

            <div className="flex flex-col items-center space-y-6">
              {qrCodeUrl ? (
                <Card className="p-6 bg-card border-border shadow-sm transition-all duration-300">
                  <img
                    src={qrCodeUrl || "/placeholder.svg"}
                    alt="Generated QR Code"
                    className="rounded-lg mx-auto"
                    style={{ width: qrSize[0], height: qrSize[0] }}
                  />
                </Card>
              ) : (
                <div
                  className="border-2 border-dashed border-border rounded-2xl flex items-center justify-center bg-muted/20 transition-colors duration-300"
                  style={{ width: qrSize[0] + 48, height: qrSize[0] + 48 }}
                >
                  <div className="text-center space-y-3">
                    <QrCode className="w-12 h-12 text-muted-foreground mx-auto" />
                    <p className="text-muted-foreground text-sm font-sans font-light">QR code will appear here</p>
                  </div>
                </div>
              )}

              {qrCodeUrl && (
                <Button
                  onClick={downloadQR}
                  variant="outline"
                  className="h-10 px-6 border-border text-foreground hover:bg-accent rounded-lg transition-all duration-200 font-sans font-medium bg-transparent"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download {format.toUpperCase()}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
