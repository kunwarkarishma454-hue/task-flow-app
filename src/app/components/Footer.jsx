import Link from "next/link"

export const Footer=()=>{
    return(
        <footer>
            <div className="bg-yellow-700 text-white py-6">
                <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-sm">&copy; 2026 TaskFlow. All rights reserved.</p>
                    <div className="flex gap-4">
                        <Link href="/privacy" className="hover:underline">Privacy Policy</Link>
                        <Link href="/terms" className="hover:underline">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
  