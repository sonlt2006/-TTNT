import { useEffect, useMemo, useRef, useState } from 'react'
import { dinh_dang_so } from '../format.js'

export default function BangBienThienBien({ bien_thien, ten_ngan, so_lan }) {
  const [chi_co_thay_doi, dat_chi_co_thay_doi] = useState(false)
  const [da_sao_chep, dat_da_sao_chep] = useState(false)
  const bo_hen = useRef(null)

  useEffect(() => () => clearTimeout(bo_hen.current), [])

  const { cac_dong, so_cot, tong_so_bien } = useMemo(() => {
    if (
      !bien_thien ||
      !Array.isArray(bien_thien.vong_lap) ||
      !Array.isArray(bien_thien.gia_tri) ||
      !Array.isArray(bien_thien.bien) ||
      bien_thien.vong_lap.length === 0
    ) {
      return { cac_dong: [], so_cot: 0, tong_so_bien: 0 }
    }

    const so_cot_hien_thi = bien_thien.bien[0]?.length ?? 0
    const tong = bien_thien.tong_so_bien ?? so_cot_hien_thi

    const danh_sach = bien_thien.vong_lap.map((t, i) => {
      const bien = bien_thien.bien[i] ?? []
      const bien_truoc = i > 0 ? (bien_thien.bien[i - 1] ?? []) : null
      const danh_dau_doi = bien.map((v, j) =>
        bien_truoc !== null ? Math.abs(v - (bien_truoc[j] ?? v)) > 1e-12 : false,
      )
      const co_thay_doi = i === 0 || danh_dau_doi.some(Boolean)
      return {
        t,
        f: bien_thien.gia_tri[i],
        bien,
        danh_dau_doi,
        co_thay_doi,
      }
    })

    return { cac_dong: danh_sach, so_cot: so_cot_hien_thi, tong_so_bien: tong }
  }, [bien_thien])

  if (cac_dong.length === 0 || so_cot === 0) return null

  const dong_hien_thi = chi_co_thay_doi ? cac_dong.filter((d) => d.co_thay_doi) : cac_dong

  async function sao_chep_csv() {
    const tieu_de = ['Vong_lap', 'f(X*)', ...Array.from({ length: so_cot }, (_, j) => `x[${j + 1}]`)]
    const noi_dung = [
      tieu_de.join(','),
      ...dong_hien_thi.map((d) => [d.t, d.f, ...d.bien].join(',')),
    ].join('\n')

    try {
      await navigator.clipboard.writeText(noi_dung)
      dat_da_sao_chep(true)
      clearTimeout(bo_hen.current)
      bo_hen.current = setTimeout(() => dat_da_sao_chep(false), 1500)
    } catch {
      dat_da_sao_chep(false)
    }
  }

  return (
    <div className="rounded-lg border border-slate-200 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-900">
            Bảng sự thay đổi các biến sau các vòng lặp {ten_ngan ? `(${ten_ngan})` : ''}
          </h3>
          <p className="mt-0.5 text-xs text-slate-500">
            Hiển thị {dong_hien_thi.length}/{cac_dong.length} mốc vòng lặp
            {tong_so_bien > so_cot ? ` · ${so_cot}/${tong_so_bien} biến đầu tiên` : ` · D = ${tong_so_bien}`}
            {so_lan > 1 ? ` · theo lần chạy tốt nhất trong ${so_lan} lần` : ''}
            {' · ô tô xanh thể hiện biến thay đổi so với mốc trước'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-xs">
            {[
              [false, 'Tất cả mốc'],
              [true, 'Chỉ vòng thay đổi'],
            ].map(([gia_tri, nhan]) => (
              <button
                key={nhan}
                type="button"
                onClick={() => dat_chi_co_thay_doi(gia_tri)}
                className={`rounded-md px-2.5 py-1 font-semibold transition ${
                  chi_co_thay_doi === gia_tri
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {nhan}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={sao_chep_csv}
            className="rounded border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            {da_sao_chep ? 'Đã sao chép CSV' : 'Sao chép CSV'}
          </button>
        </div>
      </div>

      <div className="max-h-[24rem] overflow-auto rounded-lg border border-slate-200">
        <table className="w-full border-collapse text-sm">
          <thead className="sticky top-0 z-20 bg-slate-50 text-xs font-semibold text-slate-600">
            <tr>
              <th className="sticky left-0 z-30 border-b border-r border-slate-200 bg-slate-50 px-3 py-2 text-left whitespace-nowrap">
                Vòng lặp (t)
              </th>
              <th className="border-b border-r border-slate-200 bg-slate-50 px-3 py-2 text-right whitespace-nowrap">
                f(X*)
              </th>
              {Array.from({ length: so_cot }, (_, j) => (
                <th
                  key={j}
                  className="border-b border-slate-200 bg-slate-50 px-3 py-2 text-right whitespace-nowrap"
                >
                  x[{j + 1}]
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dong_hien_thi.map((dong) => (
              <tr key={dong.t} className="border-t border-slate-100 hover:bg-slate-50/70">
                <td className="sticky left-0 z-10 border-r border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-800 whitespace-nowrap">
                  {dong.t.toLocaleString('vi-VN')}
                </td>
                <td
                  className="border-r border-slate-200 px-3 py-1.5 text-right font-semibold text-slate-900 whitespace-nowrap"
                  title={String(dong.f)}
                >
                  {dinh_dang_so(dong.f, 4)}
                </td>
                {dong.bien.map((v, j) => (
                  <td
                    key={j}
                    title={String(v)}
                    className={`px-3 py-1.5 text-right whitespace-nowrap ${
                      dong.danh_dau_doi[j]
                        ? 'bg-sky-50/70 font-semibold text-sky-900'
                        : 'text-slate-700'
                    }`}
                  >
                    {dinh_dang_so(v, 4)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
