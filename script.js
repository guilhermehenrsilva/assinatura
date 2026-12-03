/* =========================================================
   GERADOR DE ASSINATURAS - HERBOFLORA
   Modelo exclusivo: 11 - Minimalista com Ícones
   ========================================================= */

const MODELO_EXCLUSIVO = '11';

function formatarNomeTitleCase(texto) {
    if (!texto) return '';
    const preposicoes = ['de', 'da', 'do', 'dos', 'das', 'e'];
    return texto
        .trim()
        .toLowerCase()
        .split(/\s+/)
        .map((palavra, index) => {
            if (index > 0 && preposicoes.includes(palavra)) {
                return palavra;
            }
            return palavra.charAt(0).toUpperCase() + palavra.slice(1);
        })
        .join(' ');
}

function getHTML(modelo, nome, cargo, telefone, email, site, endereco = '', logoSize = 140, fontSize = 19) {
    const nomeFormatado = formatarNomeTitleCase(nome);
    const cargoFormatado = formatarNomeTitleCase(cargo);
    const rawPhone = telefone ? telefone.replace(/\D/g, '') : '';
    const linkMapaReal = "https://assinatura-virid-phi.vercel.app/endereco.html";
    const logoVerdeUrl = "https://i.postimg.cc/zv2TpRb0/01-logo-herboflora.png";

    const siteUrl = site
        ? (site.match(/^https?:\/\//) ? site : 'https://' + site)
        : "https://www.herboflora.com.br";

    const cargoSize = Math.max(10, fontSize - 6);
    const larguraLogo = Math.round(logoSize * 0.75);

    // Filtro CSS para forçar a logo a ter exatamente a cor #1E5128 (mesma cor da fonte)
    const filtroCorFonte = "filter: brightness(0) saturate(100%) invert(23%) sepia(19%) saturate(1413%) hue-rotate(84deg) brightness(93%) contrast(88%);";

// ÍCONES DO MODELO 11 (PNG embutido em base64 - compatível com Outlook)
    const ICONES = {
        branco: {
            telefone: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAKYUlEQVR4nOydCXRU1RnH/wEOIJCQsggC1RAoDQFEtkDYEmkrqGWLCmiDUkpFsccjHFQ8oKJURKXQKvQosiQGCqUIZd8qBJAQQkAOW6ClEArYCgUCgRAwS//f5IUOyWTy3szb5mV+OV/uLPfN8n1z77vvu993bw3YmOLi4tYsoiltFYmghFPCKKGURkrV/1JyKdcoOZRsShblmJQhISEnYVNCYBOo7KYserhJN0od6MMNSiZlDyWdkkajXIQNsNQAVHo9FsMpY1CidDMRQ8yjLKMxbsIiLDEAFf8Qi9+gRPn1YC1XKYsp82mIgzAZUw1AxfdmMYnyOOzJesoMGuJrmIQpBqDiReGi+N4IDMQA02mIjTAYQw1AxcvIZT6lJwKTNMoYGiILBlENBkDFh1E+5M1DCFzlC/LZD/G7fEDRa0R2F7q3AH7QziyWU1rBWfyTMoyt4QB0RLcWQMWHUCaiZHjnNOUL8p3S+R0nyHeFTujyQvxA97JIoTyCqsEWyki2hgvwE78NoJxot1Kao2pxjtKfRjgGP/CrC6Ly5Rcvl/dVTflCC0oaddAXfuCzAfjGI1lsoNRH1UW++xbq4pfwEZ+6IL7hWBafIog7ieyOlkAjmg2gXNWugUHXEAFMASWBRlir5SBNBqDy41hsotRGEE/kU/rSCPvUHqDaAFS+TIzIGD8UQbxxiRJHIxxVU1mVAah8OdmIqzYCQdRwitKFRsiprKLafvwzBJWvhUioHKRUagD++kehZOIkiDaGK7rzitcuiC/QgMUZWD9rFahIoEBLdkWXKqpQWQuYhaDy/UEGLL/zVqHCFqAMOVMRRA9+wlawzdMTHg1A5ddEyWTKjxFED45T2tEIRWWfqFHBAc/AROVnZh3AnqMZ2PHN19iXtR8x0V0xNG4gnvnZMDiEKMqzlKSyT1TUAk6waAOD2H/iIPZS4WmHM5CRlYlbt295rDf75RlIiB8Mh3CCLSCq7IPlDEDlD2GxCjpz/MzfMWvZJ9h5cDdu3lIXB9WwfgMcWLQbDuJRGmGT+wOeRkGToDPSxfQfPxib9/5NtfKFS1cvY/Wu9XAQ5XR7lwH4649n0R06837KTPhK8obFcBBx1PFdIZhlW8AoGMDhU77P2sn54uhpw8JyrOAF9zt3DKDEvTwJG7JofQocRAJ1fWf06d4CBlHqwgDq3ePfy67euQ45uZU6FgMFuTr+eekddwOMgEHUre2fAW4XfI+lW/8CBzGq9IbLAMqV7wAYRFhd/+dwFm/+MxxEf+q8ltwobQESA1kLBtG8cTP4y7mL5/FVZiocgkzpxsqNUgPEw0Aim7eEHoirwkHEy78a7neMolUzfQxw/eYNOIh4+VdD6f8Nzc9q1UIfA8R3DpT8DlV0l/OAdEESTm5Y/y9ER7RF9WrV4Q+x7WMwsNdjcBByHugkBoiCwdSuWQtdojrBV0T5816fAzqy4DCixAARMIEe7brBF0b89EkseXuhLkNZGxJhSgsQYttr9/FN/dVkfDBuGqpX96/7sjERMgoKhwn07NAd9euG4eqNa6rqp7w1H30f6gWH01RagCkGEIb0Hai67hXn+H68EW6qAWSeVy0fLZmN7+kDcjjmGqBTm45oeV+EqrpnL5zH52sWweGYawDhpSeeV1139rI5+Nd35+Bgwk1Psniq31A0a3Sfqrrihp7wse5T1LZCDJAPkxmX8GvVdSVO6N1FM+BQciwxwMgBT6OVBg/pgrXJWLljDRxIvhjAkvHeRy+9p6n+q3MmY+9R1Zk/gYJ1BhDf0LB+CarrFxQWYPT0F5F5/Bto4VpeLt5Z+D6GvfksRv12LFZs/ytsRI6s7yCfyJL4v5zrOXjklcH47rL6jP9adOx9+uof0K9LnKr6CW887QptcadxeCMk9h+BxAEj0Kh+Q1jI6upTp06V5cMscbTXrlmbTroYLN+2EkXFRaqOKSwsxNrdGxDCv5i2Xbx6SF+ePRHbD+wq93hefh7Sj2YgaX0KzvznLCKbPeAKg7QAlwEk5X4ILKJJg3sRHlqfitqp+hi2Wuw5kkEl7kOfjj1Rr075HJK5X87DwnVfeH2dwqIiHMs+ji82LUXa4b2oU+setLn/RzCRBSFKqNweWMx4jvdXpq6GVkKp/HfHTLkrinp92maMm/kKfKFF4+aY/sJUxHUypVOIDVHCI+REbHnytZwofR3ptI+MxqjHEunqeABPTP4F/CX5zXmI79QHBiLD/3BXB0ojSAK27kG5WsnNu44hrw/HyfOnYDUdItth3cwVMJAdPH/Fl7oi0mEDpDtJeXs+WreIhNUcPqUq0d0fUuVfNfc7dkD8RKtmLEM3jnCsRM4FBuP60ZcaQIYg6saBJhBWJxQr3luMwX2sW9+1R/sYGIjoeq/ccBmAfdFlFrtgMz4ePxOTEidYEg3R60FDQ6V28TtdkRvu7ugk2JAX6TlNnjLP7xB3rRg8H51UesPdABL/fR02RMbkG2etQq8O5iywHh0RZaSLQuIrl5feuWMANgl54kvYlPub/BB/emcR/jhxtuvq2Uh6d4yFgaygrvNK75SdEUuCzXm85wDsmLsJk597DU0bNoERmNX9CJ7yhFNZqHM12oCtGduwYF2yyzekF2dWGpYU6Lr4cn/AkwEkU8bwZdv15vS/s5GyaRlWbFulOvjLEw937oukKZ/BIMolale0VIE4ZLoiQNmYvgW7D6VT9uDUt9laDsWaD5ejY+sOMIADVH65q8uKDCAJe0vhAC5cuYhDJ4/g7IVzOHfhW1d56dplV9bltRu5Lsm/nY8fhIbjrdFvICFuEAxiKA1QbjquIgPIyVmu1AK2FdiM/ZQYT8vVeFuwSZqLGMGxockmUYgS5Xvcd6DCwCweIFabgyD+Msfbpg+VLdonc32n8f8d64JoQ+Iqo5SLXI94DU3kgeKaeAo28pQGEKKzRG/KFyqNDeULpLKYhiBamUbd7aisktqli6XeV5SHEUQNqZR+NEBxZRW1LN4t7kGJnjA1biMA+Qck2sHLYq3uaF2+XraXFSMET8qekW11Y7Vsn6spP0B5YckzcnzukA+ITgaGaNy7WHOCBt9AJpPVp7lUHZ5XdKMJnzJk+EZJLCTLogBB5Ep3tKITzfg1263sJyOzaIauNWFjZMXZIWVdzFrQYyO3eJQs9Gpqsp8NkI2gB1H56qOKPeB3kp5yoSYLQRxG1UHC5jr7q3xBlyxJ5cwvkUxJcD5zKV35nXUJYDViO9vnWHwC5+22JH4x8e1oj6H3gu55wvyAySzawS32xQFIzFRbvZUvGL2lufiOPkfg7i8sGy+M1aOvrwhDM+X5wbezkO1uZfOCQDpJH6HIBp0PGql8wdSoV7aI/ixeo/SDPZEfzEwqfQNMwpJF2GgIWUBODCGTPVbPOYsPRyJAfk/Fa0tC1gHLV8FTkgRloziJBzErNUaGkHIFv5xKz4SF2GoZQhojgsWjFOmqpJvSaygrG6rJNlKyF/wGKj0bNsHW60Aq8w9yEo9WygiUuDzCUGKc0nkJ8cOLkiUmUTI+sylZihzT6iI2k/8BAAD//3nGPS0AAAAGSURBVAMAlmwPWI2sIlsAAAAASUVORK5CYII=",
email: (() => {
                const c = document.createElement('canvas');
                c.width = 96; c.height = 96;
                const ctx = c.getContext('2d');
                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath(); ctx.arc(48, 48, 48, 0, Math.PI * 2); ctx.fill();

                const left = 23, top = 31, width = 50, height = 34, radius = 4;
                ctx.fillStyle = '#1E5128';
                ctx.beginPath();
                ctx.roundRect(left, top, width, height, radius);
                ctx.fill();

                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 3.5;
                ctx.lineJoin = 'round';
                ctx.beginPath();
                ctx.moveTo(left + 2, top + 2);
                ctx.lineTo(48, top + height * 0.56);
                ctx.lineTo(left + width - 2, top + 2);
                ctx.stroke();

                return c.toDataURL('image/png');
            })(),
            mapa: "data:image/png;base64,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",
            site: (() => {
                const c = document.createElement('canvas');
                c.width = 96; c.height = 96;
                const ctx = c.getContext('2d');
                ctx.fillStyle = '#FFFFFF';
                ctx.beginPath(); ctx.arc(48, 48, 48, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#1E5128';
                ctx.lineWidth = 4.5;
                ctx.beginPath(); ctx.arc(48, 48, 26, 0, Math.PI * 2); ctx.stroke();
                ctx.lineWidth = 4;
                ctx.beginPath(); ctx.ellipse(48, 48, 12, 26, 0, 0, Math.PI * 2); ctx.stroke();
                ctx.beginPath();
                ctx.moveTo(48, 22); ctx.lineTo(48, 74);
                ctx.moveTo(22, 48); ctx.lineTo(74, 48);
                ctx.stroke();
                ctx.lineWidth = 3.5;
                ctx.beginPath();
                ctx.moveTo(25.5, 35); ctx.lineTo(70.5, 35);
                ctx.moveTo(25.5, 61); ctx.lineTo(70.5, 61);
                ctx.stroke();
                return c.toDataURL('image/png');
            })(),
            linkedin: "data:image/png;base64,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",
        },
    };
    const ALT = {
        telefone: 'Ligar',
        mapa: 'Como chegar (Google Maps)',
        email: 'Enviar e-mail',
        site: 'Site Herboflora',
        linkedin: 'LinkedIn'
    };
    const iconImg = (tipo, nome, tam) => `<img src="${ICONES[tipo][nome]}" alt="${ALT[nome]}" width="${tam}" height="${tam}" style="display:block; width:${tam}px; height:${tam}px; border:0;" />`;

    const wrapperStart = `<!DOCTYPE html>
<html lang="pt-BR">
<head><meta charset="UTF-8"></head>
<body style="margin:0; padding:0; background-color:#ffffff;">
<table cellpadding="0" cellspacing="0" border="0" width="100%" bgcolor="#ffffff" style="width:100%; background-color:#ffffff;">
  <tr>
    <td align="left" style="padding: 10px;">`;

    const wrapperEnd = `</td>
  </tr>
</table>
</body>
</html>`;

    // MODELO 11 (Exclusivo): Faixa verde na base com ícones PNG e divisória alinhada ao fim dos ícones
    return wrapperStart + `
<table cellpadding="0" cellspacing="0" border="0" bgcolor="#FFFFFF" style="width:auto; border-collapse:collapse; font-family:Arial, Helvetica, sans-serif; border-top:1px solid #1E5128; border-bottom:1px solid #1E5128; background-color:#FFFFFF;">
  <tr>
    <!-- Coluna da Logo ajustada para 170px para alinhar a divisória ao final do 5º ícone -->
    <td width="170" align="center" valign="middle" style="width:170px; padding:15px 12px;">
      <img src="${logoVerdeUrl}" alt="Herboflora" width="${larguraLogo}" style="display:block; width:${larguraLogo}px; max-width:100%; height:auto; border:0; ${filtroCorFonte}" />
    </td>
    <!-- Divisória vertical fina (1px) -->
    <td width="1" bgcolor="#4F4F4F" style="width:1px; background-color:#4F4F4F; font-size:0; line-height:0; padding:0;">&nbsp;</td>
    <!-- Dados do Colaborador -->
    <td valign="middle" style="padding:15px 28px 15px 20px;">
      <div style="font-size:${fontSize}px; font-weight:bold; letter-spacing:1px; color:#1E5128;">${nomeFormatado}</div>
      <div style="font-size:${cargoSize}px; font-weight:bold; letter-spacing:1px; color:#333333; margin-bottom:8px;">${cargoFormatado}</div>
    </td>
  </tr>
  <!-- Faixa Verde Fina na Base -->
  <tr>
    <td colspan="3" bgcolor="#1E5128" style="padding:4px 20px;">
      <table cellpadding="0" cellspacing="0" border="0" style="border-collapse:collapse;">
        <tr>
          <!-- Ícone Telefone (sempre visível) -->
          <td style="padding-right:10px; font-size:0; line-height:0;">
            <a href="https://assinatura-virid-phi.vercel.app/telefone.html?nome=${encodeURIComponent(nomeFormatado)}&tel=${encodeURIComponent(telefone)}" target="_blank" title="Telefone${telefone ? ': ' + telefone : ''}" style="text-decoration:none;">
              ${iconImg('branco', 'telefone', 22)}
            </a>
          </td>
          <!-- Ícone E-mail -->
          <td style="padding-right:10px; font-size:0; line-height:0;">
            <a href="mailto:${email}" target="_blank" title="Enviar e-mail" style="text-decoration:none;">
              ${iconImg('branco', 'email', 22)}
            </a>
          </td>
          <!-- Ícone Mapa -->
          <td style="padding-right:10px; font-size:0; line-height:0;">
            <a href="${linkMapaReal}" target="_blank" title="Como chegar (Google Maps)" style="text-decoration:none;">
              ${iconImg('branco', 'mapa', 22)}
            </a>
          </td>
          <!-- Ícone Site -->
          <td style="padding-right:10px; font-size:0; line-height:0;">
            <a href="${siteUrl}" target="_blank" title="Site Herboflora" style="text-decoration:none;">
              ${iconImg('branco', 'site', 22)}
            </a>
          </td>
          <!-- Ícone LinkedIn -->
          <td style="padding-right:0; font-size:0; line-height:0;">
            <a href="https://www.linkedin.com/company/herboflora-natural-products" target="_blank" title="LinkedIn" style="text-decoration:none;">
              ${iconImg('branco', 'linkedin', 22)}
            </a>
          </td>
        </tr>
      </table>
    </td>
  </tr>
</table>
` + wrapperEnd;
}

function getSignatureOnly(htmlString) {
    const doc = new DOMParser().parseFromString(htmlString, 'text/html');
    const inner = doc.body.querySelector('table table');
    return inner ? inner.outerHTML : doc.body.innerHTML;
}

function extractBodyContent(htmlString) {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    return doc.body.innerHTML;
}

function getFormValues() {
    const nomeInput = document.getElementById('input-nome') ? document.getElementById('input-nome').value : '';
    const cargoInput = document.getElementById('input-cargo') ? document.getElementById('input-cargo').value : '';
    const emailInput = document.getElementById('input-email') ? document.getElementById('input-email').value : '';
    const logoInput = document.getElementById('input-logo-size') ? document.getElementById('input-logo-size').value : 200;
    const fontInput = document.getElementById('input-font-size') ? document.getElementById('input-font-size').value : 19;

    return {
        nome: formatarNomeTitleCase(nomeInput || 'Nome do Colaborador'),
        cargo: formatarNomeTitleCase(cargoInput || 'Cargo'),
        telefone: '',
        email: emailInput,
        logoSize: parseInt(logoInput, 10) || 200,
        fontSize: parseInt(fontInput, 10) || 19
    };
}

function lockToModel11() {
    const btnToggleGallery = document.getElementById('btn-toggle-gallery');
    const galleryContainer = document.getElementById('gallery-container');

    if (btnToggleGallery) {
        btnToggleGallery.style.display = 'none';
        btnToggleGallery.disabled = true;
    }

    if (galleryContainer) {
        galleryContainer.style.display = 'none';
    }

    // Garante que qualquer seletor de modelo fique travado no Modelo 11 e oculto
    let selectModelo = document.getElementById('input-modelo');
    if (selectModelo) {
        if (selectModelo.tagName === 'SELECT') {
            Array.from(selectModelo.options).forEach(opt => {
                if (opt.value !== MODELO_EXCLUSIVO) {
                    opt.hidden = true;
                    opt.disabled = true;
                }
            });
        }
        selectModelo.value = MODELO_EXCLUSIVO;
        selectModelo.disabled = true;
        if (selectModelo.parentElement && selectModelo.parentElement.classList.contains('form-group')) {
            selectModelo.parentElement.style.display = 'none';
        }
    } else {
        const form = document.getElementById('sig-form');
        if (form) {
            const hiddenInput = document.createElement('input');
            hiddenInput.type = 'hidden';
            hiddenInput.id = 'input-modelo';
            hiddenInput.value = MODELO_EXCLUSIVO;
            form.appendChild(hiddenInput);
        }
    }
}

function updatePreview() {
    const data = getFormValues();

    const displayLogo = document.getElementById('display-logo-size');
    const displayFont = document.getElementById('display-font-size');
    const previewContainer = document.getElementById('preview-container');

    if (displayLogo) displayLogo.textContent = data.logoSize + 'px';
    if (displayFont) displayFont.textContent = data.fontSize + 'px';
    if (!previewContainer) return;

    const html = getHTML(
        MODELO_EXCLUSIVO,
        data.nome,
        data.cargo,
        data.telefone,
        data.email,
        data.site,
        data.endereco,
        data.logoSize,
        data.fontSize
    );
    previewContainer.innerHTML = html;
}

function copySpecificModel() {
    const data = getFormValues();
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = getSignatureOnly(
        getHTML(
            MODELO_EXCLUSIVO,
            data.nome,
            data.cargo,
            data.telefone,
            data.email,
            data.site,
            data.endereco,
            data.logoSize,
            data.fontSize
        )
    );
    tempDiv.style.position = 'absolute';
    tempDiv.style.left = '-9999px';
    document.body.appendChild(tempDiv);

    const range = document.createRange();
    range.selectNodeContents(tempDiv);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);

    try {
        document.execCommand('copy');
        alert('Assinatura copiada! Cole no seu sistema ou Outlook com Ctrl+V.');
    } catch (err) {
        alert('Erro ao copiar. Selecione manualmente e aperte Ctrl+C.');
    }

    window.getSelection().removeAllRanges();
    document.body.removeChild(tempDiv);
}

document.addEventListener('DOMContentLoaded', () => {
    lockToModel11();

    const form = document.getElementById('sig-form');
    if (form) {
        form.addEventListener('input', updatePreview);
        form.addEventListener('change', updatePreview);
    }

    const btnCopy = document.getElementById('btn-copy');
    if (btnCopy) {
        btnCopy.addEventListener('click', () => copySpecificModel());
    }

    const btnDownload = document.getElementById('btn-download');
    if (btnDownload) {
        btnDownload.addEventListener('click', () => {
            const data = getFormValues();
            const html = getHTML(
                MODELO_EXCLUSIVO,
                data.nome,
                data.cargo,
                data.telefone,
                data.email,
                data.site,
                data.endereco,
                data.logoSize,
                data.fontSize
            );

            const blob = new Blob(
                ['<!DOCTYPE html><html lang="pt-BR"><head><meta charset="UTF-8"></head><body style="margin:0; padding:0;">' + getSignatureOnly(html) + '</body></html>'],
                { type: 'text/html;charset=utf-8' }
            );
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');

            const safeName = data.nome
                .toLowerCase()
                .normalize('NFD')
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[^a-z0-9]/g, '_');

            a.href = url;
            a.download = "assinatura_" + safeName + "_mod11.html";
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        });
    }

    updatePreview();
});